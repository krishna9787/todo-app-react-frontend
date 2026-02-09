const ErrorMessages = {
  // 4xx — Client-side issues
  400: "We couldn’t understand your request. Please check your input and try again.",
  401: "You need to sign in to continue.",
  402: "A payment is required to continue.",
  403: "You don’t have permission to perform this action.",
  404: "We couldn’t find what you’re looking for.",
  405: "This action isn’t allowed for this request.",
  406: "This request isn’t supported in its current format.",
  408: "The request took too long. Please try again.",
  409: "This request conflicts with existing data.",
  410: "This resource is no longer available.",
  411: "Required information is missing from the request.",
  412: "Some requirements for this request weren’t met.",
  413: "The request is too large to process.",
  414: "The request address is too long.",
  415: "This content type isn’t supported.",
  416: "The requested data range isn’t available.",
  417: "The request expectations couldn’t be met.",
  418: "This action isn’t supported.",
  422: "Some of the information you provided is invalid.",
  423: "This resource is currently locked.",
  424: "A required dependency failed.",
  425: "This request was sent too early. Please try again.",
  426: "Please update your client to continue.",
  428: "Additional requirements are needed to process this request.",
  429: "You’re doing that too often. Please slow down and try again later.",
  431: "The request headers are too large.",
  451: "This content isn’t available due to legal restrictions.",

  // 5xx — Server-side issues
  500: "Something went wrong on our end. Please try again later.",
  501: "This feature isn’t available yet.",
  502: "We received an invalid response from a service we depend on.",
  503: "The service is temporarily unavailable. Please try again shortly.",
  504: "The server took too long to respond. Please try again.",
  505: "This request uses an unsupported protocol version.",
  507: "We’re out of storage and can’t complete this request.",
  508: "The server encountered an internal loop.",
  510: "This request requires additional extensions.",
  511: "Network authentication is required to continue."
};

export default function getErrorMessage(code) {
    return ErrorMessages[code] || "Unknown Status Code"
}