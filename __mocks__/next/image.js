const React = require("react");

function Image({ src, alt, ...props }) {
  return React.createElement("img", { src, alt, ...props });
}

module.exports = Image;
module.exports.default = Image;
