const { withXcodeProject } = require("expo/config-plugins");

function withIAP(config) {
  config = withXcodeProject(config, (mod) => {
    const project = mod.modResults;

    // Find the main app target
    const targets = project.pbxNativeTargetSection();
    for (const key in targets) {
      const target = targets[key];
      if (typeof target === "object" && target.productType === '"com.apple.product-type.application"') {
        // Add SystemCapabilities directly to the target attributes in the build settings
        project.addTargetAttribute("SystemCapabilities", {
          "com.apple.InAppPurchase": { enabled: 1 },
        }, { uuid: key, target: target });
        break;
      }
    }

    return mod;
  });

  return config;
}

module.exports = withIAP;
