"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.roleRouter = void 0;
const express_1 = require("@ts-rest/express");
const role_contract_1 = require("../../contract/role/role.contract");
const role_mutation_1 = require("./role.mutation");
const role_query_1 = require("./role.query");
const auth_middleware_1 = require("../../middleware/auth.middleware");
const s = (0, express_1.initServer)();
exports.roleRouter = s.router(role_contract_1.roleContract, {
    createRole: {
        middleware: [auth_middleware_1.verifyToken, (0, auth_middleware_1.authorizeRoles)("admin")],
        handler: role_mutation_1.roleMutationHandler.createRole,
    },
    updateRole: {
        middleware: [auth_middleware_1.verifyToken, (0, auth_middleware_1.authorizeRoles)("admin")],
        handler: role_mutation_1.roleMutationHandler.updateRole,
    },
    removeRole: {
        middleware: [auth_middleware_1.verifyToken, (0, auth_middleware_1.authorizeRoles)("admin")],
        handler: role_mutation_1.roleMutationHandler.removeRole,
    },
    getAllRoles: {
        middleware: [auth_middleware_1.verifyToken, (0, auth_middleware_1.authorizeRoles)("admin")],
        handler: role_query_1.roleQueryHandler.getAllRoles,
    },
    getRoleByID: {
        middleware: [auth_middleware_1.verifyToken, (0, auth_middleware_1.authorizeRoles)("admin")],
        handler: role_query_1.roleQueryHandler.getRoleByID,
    },
});
