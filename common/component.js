/**
 * 复制Object
 * @param {any} source
 * @param {any} target 
 * @param {any} map 
 */
function copyKeys(source, target, map) {
  Object.keys(map).forEach((key) => {
    if (source[key]) {
      target[map[key]] = source[key];
    }
  });
}

/**
 * 封装Component
 * @param {Object} options 
 * @param {WechatMiniprogram.Component.PropertyOption} options.props 
 * @param {WechatMiniprogram.Component.Data.data} options.data 
 * @param {WechatMiniprogram.Component.Method} options.methods 
 * @param {void} options.observers 
 * @param {void} options.created 
 */
function GhcComponent(options) {
  const GhcOptions = {};
  copyKeys(options, GhcOptions, {
    data: 'data',
    props: 'properties',
    mixins: 'behaviors',
    methods: 'methods',
    created: 'attached',
    classes: 'externalClasses',
  });

  Component(GhcOptions)
}

export {
  GhcComponent
}