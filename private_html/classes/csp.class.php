<?php

namespace OffTheGridCG;

class CSP
{
    // Scripts inlined into the page (see head.php). Their sha256 is added to script-src on
    // every request, so editing the file can never leave a stale hash behind.
    private const INLINE_SCRIPTS = ['consent-default.js'];

    public static function inlineScript(string $name): string
    {
        if (!in_array($name, self::INLINE_SCRIPTS, true)) {
            throw new \InvalidArgumentException("Not an inline script: {$name}");
        }
        return (string) file_get_contents(self::inlineScriptPath($name));
    }

    private static function inlineScriptPath(string $name): string
    {
        return __DIR__ . '/../../public_html/static/js/' . $name;
    }

    public static function setHeader(): void
    {
        header('Content-Security-Policy: ' . self::buildPolicy());
    }

    private static function buildPolicy(): string
    {
        $directives = self::loadDirectives(__DIR__ . '/../data/csp.json');

        foreach (self::INLINE_SCRIPTS as $name) {
            $hash = base64_encode(hash('sha256', self::inlineScript($name), true));
            $directives['script-src'][] = "'sha256-{$hash}'";
        }

        $parts = [];
        foreach ($directives as $directive => $sources) {
            if (!is_array($sources) || empty($sources)) {
                continue;
            }
            $parts[] = $directive . ' ' . implode(' ', $sources);
        }

        return implode('; ', $parts);
    }

    private static function loadDirectives(string $path): array
    {
        if (!file_exists($path)) {
            error_log("CSP_CONFIG_ERR: file not found at {$path}");
            return ['default-src' => ["'self'"]];
        }

        $directives = json_decode(file_get_contents($path), true);

        if (!is_array($directives) || json_last_error() !== JSON_ERROR_NONE) {
            error_log("CSP_CONFIG_ERR: invalid JSON in {$path}: " . json_last_error_msg());
            return ['default-src' => ["'self'"]];
        }

        return $directives;
    }
}
