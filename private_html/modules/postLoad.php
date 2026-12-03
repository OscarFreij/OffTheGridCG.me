<div class="postLoad">
    <script src="<?=$CONFIG->get('JS_PATH')?>navbar.js?v=<?=$CONFIG->get('ASSET_VERSION')?>" defer></script>
    <script src="<?=$CONFIG->get('JS_PATH')?>consent.js?v=<?=$CONFIG->get('ASSET_VERSION')?>" defer></script>
    <script src="<?=$CONFIG->get('JS_PATH')?>tracking.js?v=<?=$CONFIG->get('ASSET_VERSION')?>" defer></script>
<?php
    if ($page !== null)
    {
        if (file_exists($CONFIG->get('JS_PATH').$page.".js"))
        {
            echo('<script src="'.$CONFIG->get('JS_PATH').$page.".js?v=".$CONFIG->get('ASSET_VERSION').'" defer></script>');
        }
    }
    else
    {
        echo('<script src="'.$CONFIG->get('JS_PATH')."home.js?v=".$CONFIG->get('ASSET_VERSION').'" defer></script>');
    }
?>
</div>

