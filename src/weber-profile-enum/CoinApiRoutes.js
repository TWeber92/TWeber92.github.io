export const CoinApiRoutes = Object.freeze({
  GET: Object.freeze({
    "/api/coin%3FstateName={stateName}": async (req, res, controller) =>
      controller.getQuarterByStateName(req, res), // Expects { stateName } in req.body or query
    "/api/me": async (req, res, controller) =>
      controller.getAuthenticatedUser(req, res), // Handles session cookie natively
    "/api/pin": async (req, res, controller) =>
      controller.getPasswordResetPin(req, res),
  }),
  POST: Object.freeze({
    "/api/signup": async (req, res, controller) =>
      controller.postNewUserSession(req, res),
    "/api/login": async (req, res, controller) =>
      controller.postUserSessionLogin(req, res),
    "/api/coins": async (req, res, controller) =>
      controller.postAllStateQuarters(req, res),
    "/api/logout": async (req, res, controller) =>
      controller.postUserSessionLogout(req, res),
  }),
  PUT: Object.freeze({
    "/api/user/collection": async (req, res, controller) =>
      controller.putUserCollection(req, res),
    "/api/password": async (req, res, controller) =>
      controller.putUserPassword(req, res),
  }),
  DELETE: Object.freeze({
    "/api/user": async (req, res, controller) =>
      controller.deleteUser(req, res),
  }),
});
