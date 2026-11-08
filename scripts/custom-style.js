'use strict';

/**
 * 将自定义风格覆写样式注入到所有页面的 </head> 之前。
 *
 * 样式本体位于 source/css/custom.css，
 * 注入点在主题自带的 /css/default.css 之后，因此可以安全地覆盖主题默认样式。
 */
hexo.extend.injector.register('head_end', () => {
    const root = hexo.config.root || '/';
    return `<link rel="stylesheet" href="${root}css/custom.css">`;
}, 'default');
