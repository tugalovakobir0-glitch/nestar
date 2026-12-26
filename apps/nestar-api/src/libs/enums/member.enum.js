"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MemberAuthType = exports.MemberStatus = exports.MemberType = void 0;
const graphql_1 = require("@nestjs/graphql");
var MemberType;
(function (MemberType) {
    MemberType["USER"] = "USER";
    MemberType["AGENT"] = "AGENT";
    MemberType["ADMIN"] = "ADMIN";
})(MemberType || (exports.MemberType = MemberType = {}));
(0, graphql_1.registerEnumType)(MemberType, {
    name: 'MemberType',
});
var MemberStatus;
(function (MemberStatus) {
    MemberStatus["ACTIVE"] = "ACTIVE";
    MemberStatus["BLOCK"] = "BLOCK";
    MemberStatus["DELETE"] = "DELETE";
})(MemberStatus || (exports.MemberStatus = MemberStatus = {}));
(0, graphql_1.registerEnumType)(MemberStatus, {
    name: 'MemberStatus',
});
var MemberAuthType;
(function (MemberAuthType) {
    MemberAuthType["EMAIL"] = "EMAIL";
    MemberAuthType["PHONE"] = "PHONE";
    MemberAuthType["TELEGRAM"] = "TELEGRAM";
})(MemberAuthType || (exports.MemberAuthType = MemberAuthType = {}));
(0, graphql_1.registerEnumType)(MemberAuthType, {
    name: 'MemberAuthType',
});
//# sourceMappingURL=member.enum.js.map