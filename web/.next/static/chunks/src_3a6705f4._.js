(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/components/Navbar.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Navbar",
    ()=>Navbar
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Navigation$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/navigation.js [app-client] (ecmascript) <export default as Navigation>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ShieldAlert$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/shield-alert.js [app-client] (ecmascript) <export default as ShieldAlert>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$radio$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Radio$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/radio.js [app-client] (ecmascript) <export default as Radio>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$car$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Car$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/car.js [app-client] (ecmascript) <export default as Car>");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
function Navbar(param) {
    let { wsStatus, backendReachable = false } = param;
    _s();
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"])();
    const isAdmin = pathname === null || pathname === void 0 ? void 0 : pathname.startsWith('/admin');
    const statusColor = wsStatus === 'CONNECTED' ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30' : wsStatus === 'RECONNECTING' || wsStatus === 'CONNECTING' ? 'bg-amber-500/15 text-amber-400 border-amber-500/30' : 'bg-slate-800 text-slate-400 border-slate-700';
    const dotColor = wsStatus === 'CONNECTED' ? 'bg-emerald-400' : wsStatus === 'RECONNECTING' || wsStatus === 'CONNECTING' ? 'bg-amber-400 animate-pulse' : 'bg-slate-500';
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
        className: "flex h-14 shrink-0 items-center justify-between border-b border-slate-800 bg-slate-950 px-5",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center gap-6",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        href: "/",
                        className: "flex items-center gap-2.5",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white shadow-md shadow-indigo-600/30",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$car$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Car$3e$__["Car"], {
                                    className: "h-4 w-4"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Navbar.tsx",
                                    lineNumber: 37,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/Navbar.tsx",
                                lineNumber: 36,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "leading-tight",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-sm font-bold tracking-tight text-white",
                                        children: "Veloce"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Navbar.tsx",
                                        lineNumber: 40,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "ml-1.5 rounded bg-indigo-500/20 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-indigo-300",
                                        children: "AI Mobility"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Navbar.tsx",
                                        lineNumber: 41,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Navbar.tsx",
                                lineNumber: 39,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/Navbar.tsx",
                        lineNumber: 35,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                        className: "flex items-center gap-1",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                href: "/",
                                className: "flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ".concat(!isAdmin ? 'bg-slate-800 text-white' : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Navigation$3e$__["Navigation"], {
                                        className: "h-3.5 w-3.5"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Navbar.tsx",
                                        lineNumber: 56,
                                        columnNumber: 13
                                    }, this),
                                    "Rider Booking"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Navbar.tsx",
                                lineNumber: 48,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                href: "/admin",
                                className: "flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ".concat(isAdmin ? 'bg-slate-800 text-white' : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ShieldAlert$3e$__["ShieldAlert"], {
                                        className: "h-3.5 w-3.5"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Navbar.tsx",
                                        lineNumber: 67,
                                        columnNumber: 13
                                    }, this),
                                    "Fleet Command Center"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Navbar.tsx",
                                lineNumber: 59,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/Navbar.tsx",
                        lineNumber: 47,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/Navbar.tsx",
                lineNumber: 34,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center gap-3",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] font-medium ".concat(statusColor),
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "h-2 w-2 rounded-full ".concat(dotColor)
                        }, void 0, false, {
                            fileName: "[project]/src/components/Navbar.tsx",
                            lineNumber: 77,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$radio$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Radio$3e$__["Radio"], {
                            className: "h-3 w-3"
                        }, void 0, false, {
                            fileName: "[project]/src/components/Navbar.tsx",
                            lineNumber: 78,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            children: wsStatus === 'CONNECTED' ? 'WS Live' : backendReachable ? "WS ".concat(wsStatus) : 'Simulation Telemetry'
                        }, void 0, false, {
                            fileName: "[project]/src/components/Navbar.tsx",
                            lineNumber: 79,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/Navbar.tsx",
                    lineNumber: 74,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/Navbar.tsx",
                lineNumber: 73,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/Navbar.tsx",
        lineNumber: 33,
        columnNumber: 5
    }, this);
}
_s(Navbar, "xbyQPtUVMO7MNj7WjJlpdWqRcTo=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"]
    ];
});
_c = Navbar;
var _c;
__turbopack_context__.k.register(_c, "Navbar");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/schemas.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CoordinateSchema",
    ()=>CoordinateSchema,
    "CreateRideRequestSchema",
    ()=>CreateRideRequestSchema,
    "FareBreakdownSchema",
    ()=>FareBreakdownSchema,
    "PricingEstimateSchema",
    ()=>PricingEstimateSchema,
    "RideSchema",
    ()=>RideSchema,
    "RideStatus",
    ()=>RideStatus,
    "RideStatusSchema",
    ()=>RideStatusSchema,
    "SafetyAlertSchema",
    ()=>SafetyAlertSchema,
    "SupportTicketSchema",
    ()=>SupportTicketSchema,
    "VehicleClass",
    ()=>VehicleClass,
    "VehicleClassSchema",
    ()=>VehicleClassSchema
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v3/external.js [app-client] (ecmascript) <export * as z>");
;
var VehicleClass = /*#__PURE__*/ function(VehicleClass) {
    VehicleClass["BIKE"] = "BIKE";
    VehicleClass["SEDAN"] = "SEDAN";
    VehicleClass["SUV"] = "SUV";
    return VehicleClass;
}({});
const VehicleClassSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].nativeEnum(VehicleClass);
_c = VehicleClassSchema;
var RideStatus = /*#__PURE__*/ function(RideStatus) {
    RideStatus["REQUESTED"] = "REQUESTED";
    RideStatus["SEARCHING_DRIVER"] = "SEARCHING_DRIVER";
    RideStatus["ASSIGNED"] = "ASSIGNED";
    RideStatus["ACCEPTED"] = "ACCEPTED";
    RideStatus["ARRIVED_AT_PICKUP"] = "ARRIVED_AT_PICKUP";
    RideStatus["IN_TRANSIT"] = "IN_TRANSIT";
    RideStatus["COMPLETED"] = "COMPLETED";
    RideStatus["CANCELLED"] = "CANCELLED";
    return RideStatus;
}({});
const RideStatusSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].nativeEnum(RideStatus);
_c1 = RideStatusSchema;
const CoordinateSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    lat: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].number().min(-90.0).max(90.0),
    lng: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].number().min(-180.0).max(180.0)
});
const FareBreakdownSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    baseFare: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].number().min(0),
    perKmRate: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].number().min(0),
    distanceKm: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].number().min(0),
    distanceFare: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].number().min(0),
    perMinRate: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].number().min(0),
    durationMin: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].number().min(0),
    timeFare: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].number().min(0),
    surgeMultiplier: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].number().min(1.0).max(5.0).default(1.0),
    totalFare: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].number().min(0),
    currency: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().length(3).default('USD')
});
const CreateRideRequestSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    riderId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().uuid('Invalid rider UUID'),
    pickupAddress: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(3).max(500),
    pickupLocation: CoordinateSchema,
    dropoffAddress: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(3).max(500),
    dropoffLocation: CoordinateSchema,
    vehicleClass: VehicleClassSchema.default("SEDAN")
});
const RideSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    id: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().uuid(),
    riderId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().uuid(),
    driverId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().uuid().nullable().optional(),
    status: RideStatusSchema.default("REQUESTED"),
    pickupAddress: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string(),
    pickupLocation: CoordinateSchema,
    dropoffAddress: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string(),
    dropoffLocation: CoordinateSchema,
    fareBreakdown: FareBreakdownSchema,
    vehicleClass: VehicleClassSchema.default("SEDAN"),
    surgeMultiplier: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].number().optional(),
    otp: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().length(4).optional(),
    createdAt: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].union([
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string(),
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].date()
    ]).optional(),
    acceptedAt: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].union([
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string(),
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].date()
    ]).nullable().optional(),
    arrivedAt: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].union([
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string(),
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].date()
    ]).nullable().optional(),
    startedAt: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].union([
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string(),
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].date()
    ]).nullable().optional(),
    completedAt: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].union([
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string(),
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].date()
    ]).nullable().optional()
});
const PricingEstimateSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    distanceKm: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].number(),
    estimatedDurationMinutes: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].number(),
    vehicleClass: VehicleClassSchema,
    baseFare: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].number(),
    distanceFare: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].number(),
    timeFare: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].number(),
    surgeMultiplier: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].number().min(1.0).max(3.5),
    isSurgeActive: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].boolean(),
    surgeJustification: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string(),
    finalFare: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].number(),
    currency: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().default('USD')
});
const SafetyAlertSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    id: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string(),
    rideId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string(),
    driverId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string(),
    type: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].enum([
        'SAFETY_CORRIDOR_DEVIATION',
        'SAFETY_UNSCHEDULED_STOP'
    ]),
    severity: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].enum([
        'MEDIUM',
        'HIGH',
        'CRITICAL'
    ]),
    details: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
        deviationMeters: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].number().optional(),
        stoppedDurationSeconds: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].number().optional(),
        currentLocation: CoordinateSchema,
        speed: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].number()
    }),
    timestamp: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].number()
});
const SupportTicketSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    id: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string(),
    userId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string(),
    rideId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().optional(),
    complaintText: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string(),
    status: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].enum([
        'RESOLVED',
        'REFUNDED',
        'ESCALATED',
        'REJECTED'
    ]),
    resolutionNotes: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string(),
    refundIssued: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].number().min(0),
    auditLog: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].array(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string()),
    createdAt: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].number()
});
var _c, _c1;
__turbopack_context__.k.register(_c, "VehicleClassSchema");
__turbopack_context__.k.register(_c1, "RideStatusSchema");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/geo.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "computeBearing",
    ()=>computeBearing,
    "fetchOsrmRoute",
    ()=>fetchOsrmRoute,
    "getH3Cell",
    ()=>getH3Cell,
    "getH3HexBoundary",
    ()=>getH3HexBoundary,
    "getH3KRing",
    ()=>getH3KRing,
    "haversineDistanceKm",
    ()=>haversineDistanceKm
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$h3$2d$js$2f$dist$2f$browser$2f$h3$2d$js$2e$es$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/h3-js/dist/browser/h3-js.es.js [app-client] (ecmascript)");
;
const EARTH_RADIUS_KM = 6371;
function haversineDistanceKm(a, b) {
    const toRad = (d)=>d * Math.PI / 180;
    const dLat = toRad(b.lat - a.lat);
    const dLng = toRad(b.lng - a.lng);
    const lat1 = toRad(a.lat);
    const lat2 = toRad(b.lat);
    const sinDLat = Math.sin(dLat / 2);
    const sinDLng = Math.sin(dLng / 2);
    const h = sinDLat * sinDLat + Math.cos(lat1) * Math.cos(lat2) * sinDLng * sinDLng;
    return 2 * EARTH_RADIUS_KM * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h));
}
function computeBearing(from, to) {
    const toRad = (d)=>d * Math.PI / 180;
    const toDeg = (r)=>r * 180 / Math.PI;
    const lat1 = toRad(from.lat);
    const lat2 = toRad(to.lat);
    const dLng = toRad(to.lng - from.lng);
    const y = Math.sin(dLng) * Math.cos(lat2);
    const x = Math.cos(lat1) * Math.sin(lat2) - Math.sin(lat1) * Math.cos(lat2) * Math.cos(dLng);
    return (toDeg(Math.atan2(y, x)) + 360) % 360;
}
function getH3Cell(lat, lng) {
    let resolution = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : 8;
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$h3$2d$js$2f$dist$2f$browser$2f$h3$2d$js$2e$es$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["latLngToCell"])(lat, lng, resolution);
}
function getH3HexBoundary(h3Index) {
    const boundary = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$h3$2d$js$2f$dist$2f$browser$2f$h3$2d$js$2e$es$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cellToBoundary"])(h3Index);
    return boundary.map((param)=>{
        let [lat, lng] = param;
        return {
            lat,
            lng
        };
    });
}
function getH3KRing(h3Index) {
    let k = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 1;
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$h3$2d$js$2f$dist$2f$browser$2f$h3$2d$js$2e$es$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["gridDisk"])(h3Index, k);
}
async function fetchOsrmRoute(pickup, dropoff, signal) {
    var _data_routes, _route_geometry;
    if (Math.abs(pickup.lat - dropoff.lat) < 1e-6 && Math.abs(pickup.lng - dropoff.lng) < 1e-6) {
        return null;
    }
    const url = "https://router.project-osrm.org/route/v1/driving/".concat(pickup.lng, ",").concat(pickup.lat, ";").concat(dropoff.lng, ",").concat(dropoff.lat, "?overview=full&geometries=geojson");
    const res = await fetch(url, {
        signal
    });
    if (!res.ok) {
        throw new Error("OSRM routing failed with status ".concat(res.status));
    }
    const data = await res.json();
    const route = (_data_routes = data.routes) === null || _data_routes === void 0 ? void 0 : _data_routes[0];
    const rawCoords = route === null || route === void 0 ? void 0 : (_route_geometry = route.geometry) === null || _route_geometry === void 0 ? void 0 : _route_geometry.coordinates;
    if (data.code !== 'Ok' || !route || !rawCoords || rawCoords.length < 2) {
        return null;
    }
    const coordinates = rawCoords.map((param)=>{
        let [lng, lat] = param;
        return {
            lat,
            lng
        };
    });
    const distanceKm = Math.round(route.distance / 1000 * 100) / 100;
    const durationMinutes = Math.max(1, Math.round(route.duration / 60));
    return {
        coordinates,
        distanceKm,
        durationMinutes
    };
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/map/FleetMap.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "FleetMap",
    ()=>FleetMap
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$vis$2e$gl$2f$react$2d$google$2d$maps$2f$dist$2f$chunks$2f$use$2d$map$2d$3d$2d$Bc_q95nK$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__t__as__APIProvider$3e$__ = __turbopack_context__.i("[project]/node_modules/@vis.gl/react-google-maps/dist/chunks/use-map-3d-Bc_q95nK.mjs [app-client] (ecmascript) <export t as APIProvider>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$vis$2e$gl$2f$react$2d$google$2d$maps$2f$dist$2f$index$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@vis.gl/react-google-maps/dist/index.modern.mjs [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/plus.js [app-client] (ecmascript) <export default as Plus>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$minus$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Minus$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/minus.js [app-client] (ecmascript) <export default as Minus>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$compass$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Compass$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/compass.js [app-client] (ecmascript) <export default as Compass>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layers$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Layers$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/layers.js [app-client] (ecmascript) <export default as Layers>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/map-pin.js [app-client] (ecmascript) <export default as MapPin>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/loader-circle.js [app-client] (ecmascript) <export default as Loader2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Map$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/map.js [app-client] (ecmascript) <export default as Map>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$globe$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Globe$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/globe.js [app-client] (ecmascript) <export default as Globe>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/schemas.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/geo.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
;
function getSurgeColor(multiplier) {
    if (multiplier >= 2.5) {
        return {
            fill: '#f43f5e',
            fillOpacity: 0.3,
            stroke: '#f43f5e',
            text: '#fda4af'
        };
    }
    if (multiplier >= 1.5) {
        return {
            fill: '#f59e0b',
            fillOpacity: 0.25,
            stroke: '#f59e0b',
            text: '#fcd34d'
        };
    }
    if (multiplier > 1.0) {
        return {
            fill: '#6366f1',
            fillOpacity: 0.2,
            stroke: '#6366f1',
            text: '#a5b4fc'
        };
    }
    return {
        fill: '#10b981',
        fillOpacity: 0.12,
        stroke: '#10b981',
        text: '#6ee7b7'
    };
}
function getVehicleColor(status, highlighted) {
    if (highlighted) return '#f43f5e';
    if (status === 'BUSY') return '#6366f1';
    if (status === 'ONLINE') return '#10b981';
    return '#64748b';
}
const TILE_LAYERS = {
    street: {
        url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
        attribution: '&copy; OpenStreetMap contributors',
        maxZoom: 19,
        label: 'OpenStreetMap'
    },
    satellite: {
        url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
        attribution: 'Tiles &copy; Esri',
        maxZoom: 19,
        label: 'Esri Satellite'
    }
};
function buildVehicleSvgMarkup(vehicleClass, status, bearing, highlighted) {
    const color = getVehicleColor(status, highlighted);
    const size = vehicleClass === __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["VehicleClass"].BIKE ? 26 : 30;
    const bodyMarkup = vehicleClass === __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["VehicleClass"].BIKE ? '<rect x="13" y="8" width="6" height="16" rx="3" fill="'.concat(color, '" stroke="#ffffff" stroke-width="1.75" />') : vehicleClass === __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["VehicleClass"].SUV ? '<rect x="9" y="6" width="14" height="20" rx="4" fill="'.concat(color, '" stroke="#ffffff" stroke-width="1.75" />') : '<rect x="10" y="7" width="12" height="18" rx="3.5" fill="'.concat(color, '" stroke="#ffffff" stroke-width="1.75" />');
    const pingMarkup = highlighted ? '<span class="absolute h-10 w-10 rounded-full bg-rose-500/45 animate-ping"></span>' : '';
    return '\n    <div class="relative flex items-center justify-center" style="width: 38px; height: 38px; transform: rotate('.concat(bearing, 'deg); transition: transform 0.6s linear;">\n      ').concat(pingMarkup, '\n      <svg width="').concat(size, '" height="').concat(size, '" viewBox="0 0 32 32" fill="none" style="filter: drop-shadow(0 2px 5px rgba(0,0,0,0.85)) drop-shadow(0 0 2px rgba(15,23,42,0.9));">\n        <path d="M16 2 L24 14 L16 11 L8 14 Z" fill="').concat(color, '" fill-opacity="0.45" stroke="#ffffff" stroke-opacity="0.7" stroke-width="0.75" />\n        ').concat(bodyMarkup, '\n        <rect x="11.5" y="10" width="9" height="4" rx="1" fill="#0f172a" fill-opacity="0.9" />\n      </svg>\n    </div>\n  ');
}
function buildPinMarkup(kind) {
    if (kind === 'pickup') {
        return '\n      <div class="relative flex flex-col items-center" style="transform: translate(-50%, -50%);">\n        <span style="position:absolute; top:-22px; white-space:nowrap; font-size:10px; font-weight:700; letter-spacing:0.04em; color:#6ee7b7; background:rgba(15,23,42,0.92); border:1px solid rgba(16,185,129,0.7); border-radius:6px; padding:1px 6px; box-shadow:0 3px 10px rgba(0,0,0,0.65);">PICKUP</span>\n        <div style="display:flex; align-items:center; justify-content:center; width:28px; height:28px; border-radius:9999px; background:rgba(16,185,129,0.28); box-shadow:0 2px 8px rgba(0,0,0,0.45);">\n          <div style="width:15px; height:15px; border-radius:9999px; background:#10b981; border:2.5px solid #ffffff; box-shadow:0 2px 8px rgba(0,0,0,0.75);"></div>\n        </div>\n      </div>\n    ';
    }
    return '\n    <div class="relative flex flex-col items-center" style="transform: translate(-50%, -50%);">\n      <span style="position:absolute; top:-22px; white-space:nowrap; font-size:10px; font-weight:700; letter-spacing:0.04em; color:#fda4af; background:rgba(15,23,42,0.92); border:1px solid rgba(244,63,94,0.7); border-radius:6px; padding:1px 6px; box-shadow:0 3px 10px rgba(0,0,0,0.65);">DROPOFF</span>\n      <div style="display:flex; align-items:center; justify-content:center; width:28px; height:28px; border-radius:9999px; background:rgba(244,63,94,0.28); box-shadow:0 2px 8px rgba(0,0,0,0.45);">\n        <div style="width:14px; height:14px; border-radius:3px; background:#f43f5e; border:2.5px solid #ffffff; box-shadow:0 2px 8px rgba(0,0,0,0.75);"></div>\n      </div>\n    </div>\n  ';
}
function VehicleSvgIcon(param) {
    let { vehicleClass, status, bearing, highlighted } = param;
    const color = getVehicleColor(status, highlighted);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "relative flex items-center justify-center transition-all duration-700 ease-linear",
        style: {
            transform: "rotate(".concat(bearing, "deg)")
        },
        children: [
            highlighted && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "absolute h-9 w-9 rounded-full bg-rose-500/40 animate-ping"
            }, void 0, false, {
                fileName: "[project]/src/components/map/FleetMap.tsx",
                lineNumber: 152,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                width: vehicleClass === __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["VehicleClass"].BIKE ? 24 : 28,
                height: vehicleClass === __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["VehicleClass"].BIKE ? 24 : 28,
                viewBox: "0 0 32 32",
                fill: "none",
                className: "drop-shadow-[0_2px_6px_rgba(0,0,0,0.8)]",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M16 2 L24 14 L16 11 L8 14 Z",
                        fill: color,
                        fillOpacity: "0.35"
                    }, void 0, false, {
                        fileName: "[project]/src/components/map/FleetMap.tsx",
                        lineNumber: 162,
                        columnNumber: 9
                    }, this),
                    vehicleClass === __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["VehicleClass"].BIKE ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                        x: "13",
                        y: "8",
                        width: "6",
                        height: "16",
                        rx: "3",
                        fill: color,
                        stroke: "#ffffff",
                        strokeWidth: "1.75"
                    }, void 0, false, {
                        fileName: "[project]/src/components/map/FleetMap.tsx",
                        lineNumber: 165,
                        columnNumber: 11
                    }, this) : vehicleClass === __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["VehicleClass"].SUV ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                        x: "9",
                        y: "6",
                        width: "14",
                        height: "20",
                        rx: "4",
                        fill: color,
                        stroke: "#ffffff",
                        strokeWidth: "1.75"
                    }, void 0, false, {
                        fileName: "[project]/src/components/map/FleetMap.tsx",
                        lineNumber: 167,
                        columnNumber: 11
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                        x: "10",
                        y: "7",
                        width: "12",
                        height: "18",
                        rx: "3.5",
                        fill: color,
                        stroke: "#ffffff",
                        strokeWidth: "1.75"
                    }, void 0, false, {
                        fileName: "[project]/src/components/map/FleetMap.tsx",
                        lineNumber: 169,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                        x: "11.5",
                        y: "10",
                        width: "9",
                        height: "4",
                        rx: "1",
                        fill: "#0f172a",
                        fillOpacity: "0.85"
                    }, void 0, false, {
                        fileName: "[project]/src/components/map/FleetMap.tsx",
                        lineNumber: 172,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/map/FleetMap.tsx",
                lineNumber: 154,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/map/FleetMap.tsx",
        lineNumber: 147,
        columnNumber: 5
    }, this);
}
_c = VehicleSvgIcon;
function PinDropOverlay(param) {
    let { pinMode, onPinModeChange, isReverseGeocoding } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "data-map-control": "true",
        className: "absolute left-4 top-4 z-[1000] flex flex-wrap items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/90 p-1.5 text-xs shadow-xl backdrop-blur",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "flex items-center gap-1.5 px-2 text-[11px] font-medium text-slate-300",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__["MapPin"], {
                        className: "h-3.5 w-3.5 text-indigo-400"
                    }, void 0, false, {
                        fileName: "[project]/src/components/map/FleetMap.tsx",
                        lineNumber: 193,
                        columnNumber: 9
                    }, this),
                    "Click map to pin:"
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/map/FleetMap.tsx",
                lineNumber: 192,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                onClick: ()=>onPinModeChange === null || onPinModeChange === void 0 ? void 0 : onPinModeChange('pickup'),
                className: "flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[11px] font-semibold transition ".concat(pinMode === 'pickup' ? 'bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-500/50' : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "h-2 w-2 rounded-full bg-emerald-400"
                    }, void 0, false, {
                        fileName: "[project]/src/components/map/FleetMap.tsx",
                        lineNumber: 205,
                        columnNumber: 9
                    }, this),
                    "Pickup"
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/map/FleetMap.tsx",
                lineNumber: 196,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                onClick: ()=>onPinModeChange === null || onPinModeChange === void 0 ? void 0 : onPinModeChange('dropoff'),
                className: "flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[11px] font-semibold transition ".concat(pinMode === 'dropoff' ? 'bg-rose-500/20 text-rose-300 ring-1 ring-rose-500/50' : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "h-2 w-2 rounded-sm bg-rose-400"
                    }, void 0, false, {
                        fileName: "[project]/src/components/map/FleetMap.tsx",
                        lineNumber: 217,
                        columnNumber: 9
                    }, this),
                    "Dropoff"
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/map/FleetMap.tsx",
                lineNumber: 208,
                columnNumber: 7
            }, this),
            isReverseGeocoding && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "flex items-center gap-1 px-2 text-[11px] text-indigo-300",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
                        className: "h-3 w-3 animate-spin"
                    }, void 0, false, {
                        fileName: "[project]/src/components/map/FleetMap.tsx",
                        lineNumber: 222,
                        columnNumber: 11
                    }, this),
                    "Resolving..."
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/map/FleetMap.tsx",
                lineNumber: 221,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/map/FleetMap.tsx",
        lineNumber: 188,
        columnNumber: 5
    }, this);
}
_c1 = PinDropOverlay;
/**
 * Interactive Leaflet tile map fallback when NEXT_PUBLIC_GOOGLE_MAPS_API_KEY is unset.
 * Supports full-color OpenStreetMap street tiles and Esri World Imagery satellite tiles.
 */ function OpenStreetMapTileMap(param) {
    let { center = {
        lat: 12.3712,
        lng: 78.0067
    }, defaultZoom, pickupLocation, dropoffLocation, routeCoordinates, drivers, assignedDriver, h3SurgeCells = [], showH3Overlay = true, onSelectDriver, highlightedDriverId, mode, onMapClick, pinMode = 'pickup', onPinModeChange, isReverseGeocoding = false } = param;
    _s();
    const containerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const leafletRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const mapRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const tileLayerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const h3LayerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const routeLayerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const pinsLayerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const driversLayerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const driverMarkersRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(new Map());
    const assignedMarkerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const onMapClickRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(onMapClick);
    const onSelectDriverRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(onSelectDriver);
    const resolvedZoom = defaultZoom !== null && defaultZoom !== void 0 ? defaultZoom : mode === 'admin' ? 11 : 13;
    const initialCenterRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(center);
    const resolvedZoomRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(resolvedZoom);
    const lastFittedKeyRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])('');
    const [mapReady, setMapReady] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [tileStyle, setTileStyle] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('street');
    const [hoveredDriver, setHoveredDriver] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [h3Enabled, setH3Enabled] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(showH3Overlay);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "OpenStreetMapTileMap.useEffect": ()=>{
            onMapClickRef.current = onMapClick;
        }
    }["OpenStreetMapTileMap.useEffect"], [
        onMapClick
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "OpenStreetMapTileMap.useEffect": ()=>{
            onSelectDriverRef.current = onSelectDriver;
        }
    }["OpenStreetMapTileMap.useEffect"], [
        onSelectDriver
    ]);
    const snappedRouteCoordinates = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "OpenStreetMapTileMap.useMemo[snappedRouteCoordinates]": ()=>{
            if (!routeCoordinates || routeCoordinates.length < 2) return null;
            return [
                ...pickupLocation ? [
                    pickupLocation
                ] : [],
                ...routeCoordinates,
                ...dropoffLocation ? [
                    dropoffLocation
                ] : []
            ];
        }
    }["OpenStreetMapTileMap.useMemo[snappedRouteCoordinates]"], [
        routeCoordinates,
        pickupLocation,
        dropoffLocation
    ]);
    // Initialize Leaflet map client-side
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "OpenStreetMapTileMap.useEffect": ()=>{
            let cancelled = false;
            const container = containerRef.current;
            if (!container) return;
            const init = {
                "OpenStreetMapTileMap.useEffect.init": async ()=>{
                    const L = (await __turbopack_context__.A("[project]/node_modules/leaflet/dist/leaflet-src.js [app-client] (ecmascript, async loader)")).default;
                    if (cancelled || !containerRef.current) return;
                    leafletRef.current = L;
                    const map = L.map(containerRef.current, {
                        center: [
                            initialCenterRef.current.lat,
                            initialCenterRef.current.lng
                        ],
                        zoom: resolvedZoomRef.current,
                        zoomControl: false,
                        attributionControl: true
                    });
                    h3LayerRef.current = L.layerGroup().addTo(map);
                    routeLayerRef.current = L.layerGroup().addTo(map);
                    pinsLayerRef.current = L.layerGroup().addTo(map);
                    driversLayerRef.current = L.layerGroup().addTo(map);
                    map.on('click', {
                        "OpenStreetMapTileMap.useEffect.init": (e)=>{
                            var _onMapClickRef_current;
                            (_onMapClickRef_current = onMapClickRef.current) === null || _onMapClickRef_current === void 0 ? void 0 : _onMapClickRef_current.call(onMapClickRef, {
                                lat: e.latlng.lat,
                                lng: e.latlng.lng
                            });
                        }
                    }["OpenStreetMapTileMap.useEffect.init"]);
                    mapRef.current = map;
                    setMapReady(true);
                }
            }["OpenStreetMapTileMap.useEffect.init"];
            void init();
            return ({
                "OpenStreetMapTileMap.useEffect": ()=>{
                    cancelled = true;
                    setMapReady(false);
                    driverMarkersRef.current.clear();
                    assignedMarkerRef.current = null;
                    tileLayerRef.current = null;
                    if (mapRef.current) {
                        mapRef.current.remove();
                        mapRef.current = null;
                    }
                    leafletRef.current = null;
                    h3LayerRef.current = null;
                    routeLayerRef.current = null;
                    pinsLayerRef.current = null;
                    driversLayerRef.current = null;
                }
            })["OpenStreetMapTileMap.useEffect"];
        }
    }["OpenStreetMapTileMap.useEffect"], []);
    // Sync active Street / Satellite tile layer
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "OpenStreetMapTileMap.useEffect": ()=>{
            const L = leafletRef.current;
            const map = mapRef.current;
            if (!mapReady || !L || !map) return;
            if (tileLayerRef.current) {
                map.removeLayer(tileLayerRef.current);
                tileLayerRef.current = null;
            }
            const cfg = TILE_LAYERS[tileStyle];
            const nextLayer = L.tileLayer(cfg.url, {
                attribution: cfg.attribution,
                maxZoom: cfg.maxZoom
            }).addTo(map);
            nextLayer.bringToBack();
            tileLayerRef.current = nextLayer;
        }
    }["OpenStreetMapTileMap.useEffect"], [
        mapReady,
        tileStyle
    ]);
    const fitMapToBounds = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "OpenStreetMapTileMap.useCallback[fitMapToBounds]": ()=>{
            const L = leafletRef.current;
            const map = mapRef.current;
            if (!L || !map) return;
            if (pickupLocation && dropoffLocation) {
                const samePoint = Math.abs(pickupLocation.lat - dropoffLocation.lat) < 1e-5 && Math.abs(pickupLocation.lng - dropoffLocation.lng) < 1e-5;
                if (samePoint) {
                    map.setView([
                        pickupLocation.lat,
                        pickupLocation.lng
                    ], 15, {
                        animate: true
                    });
                    return;
                }
                const points = snappedRouteCoordinates ? snappedRouteCoordinates.map({
                    "OpenStreetMapTileMap.useCallback[fitMapToBounds]": (c)=>[
                            c.lat,
                            c.lng
                        ]
                }["OpenStreetMapTileMap.useCallback[fitMapToBounds]"]) : [
                    [
                        pickupLocation.lat,
                        pickupLocation.lng
                    ],
                    [
                        dropoffLocation.lat,
                        dropoffLocation.lng
                    ]
                ];
                const bounds = L.latLngBounds(points);
                if (bounds.isValid()) {
                    map.fitBounds(bounds, {
                        padding: [
                            64,
                            64
                        ],
                        maxZoom: 16,
                        animate: true
                    });
                }
                return;
            }
            if (pickupLocation) {
                map.setView([
                    pickupLocation.lat,
                    pickupLocation.lng
                ], 14, {
                    animate: true
                });
                return;
            }
            if (dropoffLocation) {
                map.setView([
                    dropoffLocation.lat,
                    dropoffLocation.lng
                ], 14, {
                    animate: true
                });
                return;
            }
            map.setView([
                center.lat,
                center.lng
            ], resolvedZoomRef.current, {
                animate: true
            });
        }
    }["OpenStreetMapTileMap.useCallback[fitMapToBounds]"], [
        pickupLocation,
        dropoffLocation,
        snappedRouteCoordinates,
        center.lat,
        center.lng
    ]);
    // Auto-fit bounds whenever pickup/dropoff or route endpoints update
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "OpenStreetMapTileMap.useEffect": ()=>{
            if (!mapReady) return;
            const routeTag = snappedRouteCoordinates ? "r:".concat(snappedRouteCoordinates.length) : 'r:0';
            var _pickupLocation_lat_toFixed, _pickupLocation_lng_toFixed, _dropoffLocation_lat_toFixed, _dropoffLocation_lng_toFixed;
            const key = pickupLocation || dropoffLocation ? "".concat((_pickupLocation_lat_toFixed = pickupLocation === null || pickupLocation === void 0 ? void 0 : pickupLocation.lat.toFixed(5)) !== null && _pickupLocation_lat_toFixed !== void 0 ? _pickupLocation_lat_toFixed : '', ",").concat((_pickupLocation_lng_toFixed = pickupLocation === null || pickupLocation === void 0 ? void 0 : pickupLocation.lng.toFixed(5)) !== null && _pickupLocation_lng_toFixed !== void 0 ? _pickupLocation_lng_toFixed : '', "|").concat((_dropoffLocation_lat_toFixed = dropoffLocation === null || dropoffLocation === void 0 ? void 0 : dropoffLocation.lat.toFixed(5)) !== null && _dropoffLocation_lat_toFixed !== void 0 ? _dropoffLocation_lat_toFixed : '', ",").concat((_dropoffLocation_lng_toFixed = dropoffLocation === null || dropoffLocation === void 0 ? void 0 : dropoffLocation.lng.toFixed(5)) !== null && _dropoffLocation_lng_toFixed !== void 0 ? _dropoffLocation_lng_toFixed : '', "|").concat(routeTag) : "c:".concat(center.lat.toFixed(5), ",").concat(center.lng.toFixed(5));
            if (lastFittedKeyRef.current !== key) {
                lastFittedKeyRef.current = key;
                fitMapToBounds();
            }
        }
    }["OpenStreetMapTileMap.useEffect"], [
        mapReady,
        pickupLocation,
        dropoffLocation,
        snappedRouteCoordinates,
        center.lat,
        center.lng,
        fitMapToBounds
    ]);
    // Sync H3 Surge Hex Overlays
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "OpenStreetMapTileMap.useEffect": ()=>{
            const L = leafletRef.current;
            const layer = h3LayerRef.current;
            if (!mapReady || !L || !layer) return;
            layer.clearLayers();
            if (!h3Enabled || h3SurgeCells.length === 0) return;
            for (const cell of h3SurgeCells){
                const boundary = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getH3HexBoundary"])(cell.h3Index);
                if (boundary.length === 0) continue;
                const colors = getSurgeColor(cell.surgeMultiplier);
                const latLngs = boundary.map({
                    "OpenStreetMapTileMap.useEffect.latLngs": (c)=>[
                            c.lat,
                            c.lng
                        ]
                }["OpenStreetMapTileMap.useEffect.latLngs"]);
                L.polygon(latLngs, {
                    color: colors.stroke,
                    weight: 1.5,
                    opacity: 0.85,
                    fillColor: colors.fill,
                    fillOpacity: colors.fillOpacity,
                    interactive: false
                }).addTo(layer);
                if (cell.surgeMultiplier > 1.0) {
                    const centroid = boundary.reduce({
                        "OpenStreetMapTileMap.useEffect.centroid": (acc, c)=>({
                                lat: acc.lat + c.lat / boundary.length,
                                lng: acc.lng + c.lng / boundary.length
                            })
                    }["OpenStreetMapTileMap.useEffect.centroid"], {
                        lat: 0,
                        lng: 0
                    });
                    L.marker([
                        centroid.lat,
                        centroid.lng
                    ], {
                        interactive: false,
                        icon: L.divIcon({
                            className: 'leaflet-div-icon',
                            iconSize: [
                                48,
                                22
                            ],
                            iconAnchor: [
                                24,
                                11
                            ],
                            html: '<div style="text-align:center; font-family:ui-monospace,monospace; font-size:11px; font-weight:700; color:'.concat(colors.text, '; background:rgba(15,23,42,0.78); border-radius:4px; padding:1px 4px; text-shadow:0 1px 3px rgba(0,0,0,0.95);">').concat(cell.surgeMultiplier.toFixed(1), "x</div>")
                        })
                    }).addTo(layer);
                }
            }
        }
    }["OpenStreetMapTileMap.useEffect"], [
        mapReady,
        h3Enabled,
        h3SurgeCells
    ]);
    // Sync OSRM Route Polyline with crisp white casing for daylight & satellite contrast
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "OpenStreetMapTileMap.useEffect": ()=>{
            const L = leafletRef.current;
            const layer = routeLayerRef.current;
            if (!mapReady || !L || !layer) return;
            layer.clearLayers();
            if (snappedRouteCoordinates && snappedRouteCoordinates.length >= 2) {
                const latLngs = snappedRouteCoordinates.map({
                    "OpenStreetMapTileMap.useEffect.latLngs": (c)=>[
                            c.lat,
                            c.lng
                        ]
                }["OpenStreetMapTileMap.useEffect.latLngs"]);
                L.polyline(latLngs, {
                    color: '#ffffff',
                    weight: 8,
                    opacity: 0.9,
                    lineCap: 'round',
                    lineJoin: 'round',
                    interactive: false
                }).addTo(layer);
                L.polyline(latLngs, {
                    color: '#2563eb',
                    weight: 4.5,
                    opacity: 0.96,
                    lineCap: 'round',
                    lineJoin: 'round',
                    interactive: false
                }).addTo(layer);
                return;
            }
            if (pickupLocation && dropoffLocation) {
                const latLngs = [
                    [
                        pickupLocation.lat,
                        pickupLocation.lng
                    ],
                    [
                        dropoffLocation.lat,
                        dropoffLocation.lng
                    ]
                ];
                L.polyline(latLngs, {
                    color: '#ffffff',
                    weight: 6,
                    opacity: 0.75,
                    lineCap: 'round',
                    interactive: false
                }).addTo(layer);
                L.polyline(latLngs, {
                    color: '#4f46e5',
                    weight: 3,
                    opacity: 0.9,
                    dashArray: '8 6',
                    lineCap: 'round',
                    interactive: false
                }).addTo(layer);
            }
        }
    }["OpenStreetMapTileMap.useEffect"], [
        mapReady,
        snappedRouteCoordinates,
        pickupLocation,
        dropoffLocation
    ]);
    // Sync Pickup & Dropoff Markers
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "OpenStreetMapTileMap.useEffect": ()=>{
            const L = leafletRef.current;
            const layer = pinsLayerRef.current;
            if (!mapReady || !L || !layer) return;
            layer.clearLayers();
            if (pickupLocation) {
                L.marker([
                    pickupLocation.lat,
                    pickupLocation.lng
                ], {
                    interactive: false,
                    zIndexOffset: 500,
                    icon: L.divIcon({
                        className: 'leaflet-div-icon',
                        iconSize: [
                            0,
                            0
                        ],
                        iconAnchor: [
                            0,
                            0
                        ],
                        html: buildPinMarkup('pickup')
                    })
                }).addTo(layer);
            }
            if (dropoffLocation) {
                L.marker([
                    dropoffLocation.lat,
                    dropoffLocation.lng
                ], {
                    interactive: false,
                    zIndexOffset: 500,
                    icon: L.divIcon({
                        className: 'leaflet-div-icon',
                        iconSize: [
                            0,
                            0
                        ],
                        iconAnchor: [
                            0,
                            0
                        ],
                        html: buildPinMarkup('dropoff')
                    })
                }).addTo(layer);
            }
        }
    }["OpenStreetMapTileMap.useEffect"], [
        mapReady,
        pickupLocation,
        dropoffLocation
    ]);
    // Sync Live Drivers & Assigned Driver Markers
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "OpenStreetMapTileMap.useEffect": ()=>{
            const L = leafletRef.current;
            const layer = driversLayerRef.current;
            if (!mapReady || !L || !layer) return;
            const activeIds = new Set(drivers.map({
                "OpenStreetMapTileMap.useEffect": (d)=>d.driverId
            }["OpenStreetMapTileMap.useEffect"]));
            // Remove departed drivers
            for (const [driverId, marker] of driverMarkersRef.current.entries()){
                if (!activeIds.has(driverId)) {
                    layer.removeLayer(marker);
                    driverMarkersRef.current.delete(driverId);
                }
            }
            // Upsert active drivers
            for (const driver of drivers){
                const isHighlighted = highlightedDriverId === driver.driverId;
                const icon = L.divIcon({
                    className: 'leaflet-div-icon',
                    iconSize: [
                        36,
                        36
                    ],
                    iconAnchor: [
                        18,
                        18
                    ],
                    html: buildVehicleSvgMarkup(driver.vehicleClass, driver.status, driver.bearing, isHighlighted)
                });
                const existing = driverMarkersRef.current.get(driver.driverId);
                if (existing) {
                    existing.setLatLng([
                        driver.lat,
                        driver.lng
                    ]);
                    existing.setIcon(icon);
                    existing.setZIndexOffset(isHighlighted ? 700 : 300);
                    existing.off('click mouseover mouseout');
                    existing.on('click', {
                        "OpenStreetMapTileMap.useEffect": ()=>{
                            var _onSelectDriverRef_current;
                            return (_onSelectDriverRef_current = onSelectDriverRef.current) === null || _onSelectDriverRef_current === void 0 ? void 0 : _onSelectDriverRef_current.call(onSelectDriverRef, driver);
                        }
                    }["OpenStreetMapTileMap.useEffect"]);
                    existing.on('mouseover', {
                        "OpenStreetMapTileMap.useEffect": ()=>setHoveredDriver(driver)
                    }["OpenStreetMapTileMap.useEffect"]);
                    existing.on('mouseout', {
                        "OpenStreetMapTileMap.useEffect": ()=>setHoveredDriver({
                                "OpenStreetMapTileMap.useEffect": (curr)=>(curr === null || curr === void 0 ? void 0 : curr.driverId) === driver.driverId ? null : curr
                            }["OpenStreetMapTileMap.useEffect"])
                    }["OpenStreetMapTileMap.useEffect"]);
                } else {
                    const marker = L.marker([
                        driver.lat,
                        driver.lng
                    ], {
                        icon,
                        zIndexOffset: isHighlighted ? 700 : 300
                    });
                    marker.on('click', {
                        "OpenStreetMapTileMap.useEffect": ()=>{
                            var _onSelectDriverRef_current;
                            return (_onSelectDriverRef_current = onSelectDriverRef.current) === null || _onSelectDriverRef_current === void 0 ? void 0 : _onSelectDriverRef_current.call(onSelectDriverRef, driver);
                        }
                    }["OpenStreetMapTileMap.useEffect"]);
                    marker.on('mouseover', {
                        "OpenStreetMapTileMap.useEffect": ()=>setHoveredDriver(driver)
                    }["OpenStreetMapTileMap.useEffect"]);
                    marker.on('mouseout', {
                        "OpenStreetMapTileMap.useEffect": ()=>setHoveredDriver({
                                "OpenStreetMapTileMap.useEffect": (curr)=>(curr === null || curr === void 0 ? void 0 : curr.driverId) === driver.driverId ? null : curr
                            }["OpenStreetMapTileMap.useEffect"])
                    }["OpenStreetMapTileMap.useEffect"]);
                    marker.addTo(layer);
                    driverMarkersRef.current.set(driver.driverId, marker);
                }
            }
            // Upsert assigned driver marker during active trip
            if (assignedDriver) {
                const assignedIcon = L.divIcon({
                    className: 'leaflet-div-icon',
                    iconSize: [
                        36,
                        36
                    ],
                    iconAnchor: [
                        18,
                        18
                    ],
                    html: buildVehicleSvgMarkup(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["VehicleClass"].SEDAN, 'BUSY', assignedDriver.bearing, true)
                });
                if (assignedMarkerRef.current) {
                    assignedMarkerRef.current.setLatLng([
                        assignedDriver.lat,
                        assignedDriver.lng
                    ]);
                    assignedMarkerRef.current.setIcon(assignedIcon);
                } else {
                    assignedMarkerRef.current = L.marker([
                        assignedDriver.lat,
                        assignedDriver.lng
                    ], {
                        icon: assignedIcon,
                        zIndexOffset: 800,
                        interactive: false
                    }).addTo(layer);
                }
            } else if (assignedMarkerRef.current) {
                layer.removeLayer(assignedMarkerRef.current);
                assignedMarkerRef.current = null;
            }
        }
    }["OpenStreetMapTileMap.useEffect"], [
        mapReady,
        drivers,
        assignedDriver,
        highlightedDriverId
    ]);
    const hasOsrmRoute = Boolean(snappedRouteCoordinates && snappedRouteCoordinates.length >= 2);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "relative h-full w-full overflow-hidden bg-[#0b101b] select-none ".concat(onMapClick ? 'fleet-map-crosshair' : ''),
        children: [
            onMapClick && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(PinDropOverlay, {
                pinMode: pinMode,
                onPinModeChange: onPinModeChange,
                isReverseGeocoding: isReverseGeocoding
            }, void 0, false, {
                fileName: "[project]/src/components/map/FleetMap.tsx",
                lineNumber: 645,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                ref: containerRef,
                className: "relative z-0 h-full w-full"
            }, void 0, false, {
                fileName: "[project]/src/components/map/FleetMap.tsx",
                lineNumber: 653,
                columnNumber: 7
            }, this),
            hoveredDriver && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "pointer-events-none absolute bottom-16 left-4 z-[1000] rounded-xl border border-slate-700/80 bg-slate-900/95 px-3.5 py-2.5 text-xs shadow-2xl backdrop-blur",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-2 font-semibold text-white",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "h-2 w-2 rounded-full ".concat(hoveredDriver.status === 'ONLINE' ? 'bg-emerald-400' : 'bg-indigo-400')
                            }, void 0, false, {
                                fileName: "[project]/src/components/map/FleetMap.tsx",
                                lineNumber: 659,
                                columnNumber: 13
                            }, this),
                            "Driver #",
                            hoveredDriver.driverId.slice(-6),
                            " · ",
                            hoveredDriver.vehicleClass
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/map/FleetMap.tsx",
                        lineNumber: 658,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-1 font-mono text-[11px] text-slate-400",
                        children: [
                            hoveredDriver.lat.toFixed(4),
                            ", ",
                            hoveredDriver.lng.toFixed(4),
                            " ·",
                            ' ',
                            hoveredDriver.speed.toFixed(1),
                            " km/h · ",
                            hoveredDriver.bearing,
                            "°"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/map/FleetMap.tsx",
                        lineNumber: 666,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/map/FleetMap.tsx",
                lineNumber: 657,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "data-map-control": "true",
                className: "absolute bottom-4 left-4 z-[1000] flex items-center gap-1 rounded-xl border border-slate-700/80 bg-slate-900/90 p-1 text-xs shadow-xl backdrop-blur",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: ()=>setTileStyle('street'),
                        className: "flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[11px] font-semibold transition ".concat(tileStyle === 'street' ? 'bg-indigo-600 text-white shadow' : 'text-slate-300 hover:bg-slate-800 hover:text-white'),
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Map$3e$__["Map"], {
                                className: "h-3.5 w-3.5"
                            }, void 0, false, {
                                fileName: "[project]/src/components/map/FleetMap.tsx",
                                lineNumber: 687,
                                columnNumber: 11
                            }, this),
                            "Street"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/map/FleetMap.tsx",
                        lineNumber: 678,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: ()=>setTileStyle('satellite'),
                        className: "flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[11px] font-semibold transition ".concat(tileStyle === 'satellite' ? 'bg-indigo-600 text-white shadow' : 'text-slate-300 hover:bg-slate-800 hover:text-white'),
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$globe$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Globe$3e$__["Globe"], {
                                className: "h-3.5 w-3.5"
                            }, void 0, false, {
                                fileName: "[project]/src/components/map/FleetMap.tsx",
                                lineNumber: 699,
                                columnNumber: 11
                            }, this),
                            "Satellite"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/map/FleetMap.tsx",
                        lineNumber: 690,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/map/FleetMap.tsx",
                lineNumber: 674,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "data-map-control": "true",
                className: "absolute right-4 top-4 z-[1000] flex flex-col gap-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: ()=>{
                            var _mapRef_current;
                            return (_mapRef_current = mapRef.current) === null || _mapRef_current === void 0 ? void 0 : _mapRef_current.zoomIn();
                        },
                        className: "flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 bg-slate-900/90 text-slate-200 shadow-lg hover:bg-slate-800",
                        title: "Zoom In",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__["Plus"], {
                            className: "h-4 w-4"
                        }, void 0, false, {
                            fileName: "[project]/src/components/map/FleetMap.tsx",
                            lineNumber: 715,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/map/FleetMap.tsx",
                        lineNumber: 709,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: ()=>{
                            var _mapRef_current;
                            return (_mapRef_current = mapRef.current) === null || _mapRef_current === void 0 ? void 0 : _mapRef_current.zoomOut();
                        },
                        className: "flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 bg-slate-900/90 text-slate-200 shadow-lg hover:bg-slate-800",
                        title: "Zoom Out",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$minus$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Minus$3e$__["Minus"], {
                            className: "h-4 w-4"
                        }, void 0, false, {
                            fileName: "[project]/src/components/map/FleetMap.tsx",
                            lineNumber: 723,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/map/FleetMap.tsx",
                        lineNumber: 717,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: fitMapToBounds,
                        className: "flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 bg-slate-900/90 text-slate-200 shadow-lg hover:bg-slate-800",
                        title: "Re-center Map",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$compass$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Compass$3e$__["Compass"], {
                            className: "h-4 w-4"
                        }, void 0, false, {
                            fileName: "[project]/src/components/map/FleetMap.tsx",
                            lineNumber: 731,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/map/FleetMap.tsx",
                        lineNumber: 725,
                        columnNumber: 9
                    }, this),
                    h3SurgeCells.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: ()=>setH3Enabled((prev)=>!prev),
                        className: "flex h-9 w-9 items-center justify-center rounded-lg border shadow-lg transition-colors ".concat(h3Enabled ? 'border-indigo-500 bg-indigo-600/90 text-white' : 'border-slate-700 bg-slate-900/90 text-slate-300 hover:bg-slate-800'),
                        title: "Toggle H3 Surge Hex Layer",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layers$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Layers$3e$__["Layers"], {
                            className: "h-4 w-4"
                        }, void 0, false, {
                            fileName: "[project]/src/components/map/FleetMap.tsx",
                            lineNumber: 744,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/map/FleetMap.tsx",
                        lineNumber: 734,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/map/FleetMap.tsx",
                lineNumber: 705,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "pointer-events-none absolute bottom-8 right-4 z-[1000] rounded-lg border border-slate-800 bg-slate-950/85 px-2.5 py-1 text-[11px] font-medium text-slate-300 backdrop-blur",
                children: [
                    center.lat.toFixed(3),
                    ", ",
                    center.lng.toFixed(3),
                    " · ",
                    TILE_LAYERS[tileStyle].label,
                    hasOsrmRoute ? ' · OSRM Route' : ''
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/map/FleetMap.tsx",
                lineNumber: 750,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/map/FleetMap.tsx",
        lineNumber: 639,
        columnNumber: 5
    }, this);
}
_s(OpenStreetMapTileMap, "cLloLaMkt33pEvERVDmJxSj6M5Q=");
_c2 = OpenStreetMapTileMap;
function FleetMap(props) {
    const apiKey = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
    if (!apiKey) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(OpenStreetMapTileMap, {
            ...props
        }, void 0, false, {
            fileName: "[project]/src/components/map/FleetMap.tsx",
            lineNumber: 762,
            columnNumber: 12
        }, this);
    }
    const center = props.center || props.pickupLocation || (props.mode === 'admin' ? {
        lat: 12.3712,
        lng: 78.0067
    } : {
        lat: 37.786,
        lng: -122.404
    });
    var _props_pinMode, _props_defaultZoom;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "relative h-full w-full",
        children: [
            props.onMapClick && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(PinDropOverlay, {
                pinMode: (_props_pinMode = props.pinMode) !== null && _props_pinMode !== void 0 ? _props_pinMode : 'pickup',
                onPinModeChange: props.onPinModeChange,
                isReverseGeocoding: props.isReverseGeocoding
            }, void 0, false, {
                fileName: "[project]/src/components/map/FleetMap.tsx",
                lineNumber: 775,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$vis$2e$gl$2f$react$2d$google$2d$maps$2f$dist$2f$chunks$2f$use$2d$map$2d$3d$2d$Bc_q95nK$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__t__as__APIProvider$3e$__["APIProvider"], {
                apiKey: apiKey,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$vis$2e$gl$2f$react$2d$google$2d$maps$2f$dist$2f$index$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Map"], {
                    defaultCenter: center,
                    defaultZoom: (_props_defaultZoom = props.defaultZoom) !== null && _props_defaultZoom !== void 0 ? _props_defaultZoom : props.mode === 'admin' ? 11 : 13,
                    mapId: "ridehailing-fleet-map",
                    className: "h-full w-full",
                    disableDefaultUI: false,
                    onClick: (e)=>{
                        if (e.detail.latLng && props.onMapClick) {
                            props.onMapClick({
                                lat: e.detail.latLng.lat,
                                lng: e.detail.latLng.lng
                            });
                        }
                    },
                    children: [
                        props.routeCoordinates && props.routeCoordinates.length >= 2 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$vis$2e$gl$2f$react$2d$google$2d$maps$2f$dist$2f$index$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Polyline"], {
                            path: [
                                ...props.pickupLocation ? [
                                    props.pickupLocation
                                ] : [],
                                ...props.routeCoordinates,
                                ...props.dropoffLocation ? [
                                    props.dropoffLocation
                                ] : []
                            ],
                            strokeColor: "#818cf8",
                            strokeOpacity: 0.95,
                            strokeWeight: 4
                        }, void 0, false, {
                            fileName: "[project]/src/components/map/FleetMap.tsx",
                            lineNumber: 798,
                            columnNumber: 13
                        }, this),
                        props.pickupLocation && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$vis$2e$gl$2f$react$2d$google$2d$maps$2f$dist$2f$index$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["AdvancedMarker"], {
                            position: props.pickupLocation,
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "h-4 w-4 rounded-full border-2 border-white bg-emerald-500 shadow-lg"
                            }, void 0, false, {
                                fileName: "[project]/src/components/map/FleetMap.tsx",
                                lineNumber: 811,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/map/FleetMap.tsx",
                            lineNumber: 810,
                            columnNumber: 13
                        }, this),
                        props.dropoffLocation && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$vis$2e$gl$2f$react$2d$google$2d$maps$2f$dist$2f$index$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["AdvancedMarker"], {
                            position: props.dropoffLocation,
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "h-4 w-4 rounded-sm border-2 border-white bg-rose-500 shadow-lg"
                            }, void 0, false, {
                                fileName: "[project]/src/components/map/FleetMap.tsx",
                                lineNumber: 816,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/map/FleetMap.tsx",
                            lineNumber: 815,
                            columnNumber: 13
                        }, this),
                        props.drivers.map((driver)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$vis$2e$gl$2f$react$2d$google$2d$maps$2f$dist$2f$index$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["AdvancedMarker"], {
                                position: {
                                    lat: driver.lat,
                                    lng: driver.lng
                                },
                                onClick: ()=>{
                                    var _props_onSelectDriver;
                                    return (_props_onSelectDriver = props.onSelectDriver) === null || _props_onSelectDriver === void 0 ? void 0 : _props_onSelectDriver.call(props, driver);
                                },
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(VehicleSvgIcon, {
                                    vehicleClass: driver.vehicleClass,
                                    status: driver.status,
                                    bearing: driver.bearing,
                                    highlighted: props.highlightedDriverId === driver.driverId
                                }, void 0, false, {
                                    fileName: "[project]/src/components/map/FleetMap.tsx",
                                    lineNumber: 825,
                                    columnNumber: 15
                                }, this)
                            }, driver.driverId, false, {
                                fileName: "[project]/src/components/map/FleetMap.tsx",
                                lineNumber: 820,
                                columnNumber: 13
                            }, this))
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/map/FleetMap.tsx",
                    lineNumber: 782,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/map/FleetMap.tsx",
                lineNumber: 781,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/map/FleetMap.tsx",
        lineNumber: 773,
        columnNumber: 5
    }, this);
}
_c3 = FleetMap;
var _c, _c1, _c2, _c3;
__turbopack_context__.k.register(_c, "VehicleSvgIcon");
__turbopack_context__.k.register(_c1, "PinDropOverlay");
__turbopack_context__.k.register(_c2, "OpenStreetMapTileMap");
__turbopack_context__.k.register(_c3, "FleetMap");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/api-client.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ApiError",
    ()=>ApiError,
    "apiClient",
    ()=>apiClient
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_define_property.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/schemas.ts [app-client] (ecmascript)");
;
;
const API_BASE_URL = ("TURBOPACK compile-time value", "http://localhost:4000") || 'http://localhost:4000';
class ApiError extends Error {
    constructor(status, message, details){
        super(message), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "status", void 0), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "details", void 0), this.status = status, this.details = details;
        this.name = 'ApiError';
    }
}
async function requestJson(path, init) {
    const url = "".concat(API_BASE_URL).concat(path);
    const res = await fetch(url, {
        ...init,
        headers: {
            'Content-Type': 'application/json',
            ...(init === null || init === void 0 ? void 0 : init.headers) || {}
        }
    });
    const data = await res.json().catch(()=>({}));
    if (!res.ok) {
        throw new ApiError(res.status, (data === null || data === void 0 ? void 0 : data.error) || "HTTP ".concat(res.status), data === null || data === void 0 ? void 0 : data.details);
    }
    return data;
}
const apiClient = {
    getBaseUrl () {
        return API_BASE_URL;
    },
    async checkHealth () {
        return requestJson('/health');
    },
    async estimatePricing (params) {
        const raw = await requestJson('/api/v1/pricing/estimate', {
            method: 'POST',
            body: JSON.stringify({
                pickupLat: params.pickupLocation.lat,
                pickupLng: params.pickupLocation.lng,
                destLat: params.dropoffLocation.lat,
                destLng: params.dropoffLocation.lng,
                vehicleClass: params.vehicleClass,
                weather: params.weather || 'CLEAR',
                ...params.distanceKm !== undefined ? {
                    distanceKm: params.distanceKm
                } : {},
                ...params.durationMinutes !== undefined ? {
                    durationMinutes: params.durationMinutes
                } : {}
            })
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PricingEstimateSchema"].parse(raw);
    },
    async requestRide (payload) {
        const validated = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CreateRideRequestSchema"].parse(payload);
        const raw = await requestJson('/rides/request', {
            method: 'POST',
            body: JSON.stringify(validated)
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RideSchema"].parse(raw);
    },
    async getRide (rideId) {
        const raw = await requestJson("/rides/".concat(rideId));
        return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RideSchema"].parse(raw);
    },
    async getRides () {
        let limit = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 50;
        return requestJson("/api/v1/rides?limit=".concat(limit));
    },
    async cancelRide (rideId) {
        let reason = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 'Cancelled by rider on web';
        const raw = await requestJson("/rides/".concat(rideId, "/cancel"), {
            method: 'POST',
            body: JSON.stringify({
                cancelledBy: 'RIDER',
                reason
            })
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RideSchema"].parse(raw);
    },
    async getNearbyDrivers (params) {
        var _params_radiusKm;
        const qs = new URLSearchParams({
            lat: String(params.lat),
            lng: String(params.lng),
            radiusKm: String((_params_radiusKm = params.radiusKm) !== null && _params_radiusKm !== void 0 ? _params_radiusKm : 5)
        });
        if (params.vehicleClass) {
            qs.set('vehicleClass', params.vehicleClass);
        }
        if (params.includeBusy) {
            qs.set('includeBusy', 'true');
        }
        return requestJson("/api/v1/drivers/nearby?".concat(qs.toString()));
    },
    async sendSupportMessage (params) {
        const raw = await requestJson('/api/v1/support/chat', {
            method: 'POST',
            body: JSON.stringify(params)
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SupportTicketSchema"].parse(raw);
    }
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/places.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "BAY_AREA_PLACES",
    ()=>BAY_AREA_PLACES,
    "NOMINATIM_USER_AGENT",
    ()=>NOMINATIM_USER_AGENT,
    "reverseGeocodeNominatim",
    ()=>reverseGeocodeNominatim,
    "searchPlaces",
    ()=>searchPlaces
]);
const BAY_AREA_PLACES = [
    {
        id: 'sf-ferry',
        name: 'Ferry Building Marketplace',
        address: '1 Ferry Building, San Francisco, CA 94111',
        location: {
            lat: 37.7955,
            lng: -122.3937
        }
    },
    {
        id: 'sf-market',
        name: '100 Market Street',
        address: '100 Market St, San Francisco, CA 94105',
        location: {
            lat: 37.7936,
            lng: -122.3958
        }
    },
    {
        id: 'sf-union-sq',
        name: 'Union Square',
        address: '333 Post St, San Francisco, CA 94108',
        location: {
            lat: 37.7880,
            lng: -122.4075
        }
    },
    {
        id: 'sf-caltrain',
        name: 'San Francisco Caltrain Station',
        address: '700 4th St, San Francisco, CA 94107',
        location: {
            lat: 37.7765,
            lng: -122.3943
        }
    },
    {
        id: 'sf-civic',
        name: 'Civic Center Plaza',
        address: '335 McAllister St, San Francisco, CA 94102',
        location: {
            lat: 37.7793,
            lng: -122.4192
        }
    },
    {
        id: 'sf-pier39',
        name: 'Pier 39 / Fisherman’s Wharf',
        address: 'Beach St & The Embarcadero, San Francisco, CA 94133',
        location: {
            lat: 37.8087,
            lng: -122.4098
        }
    },
    {
        id: 'sf-mission',
        name: 'Mission Dolores Park',
        address: 'Dolores St & 19th St, San Francisco, CA 94114',
        location: {
            lat: 37.7596,
            lng: -122.4269
        }
    },
    {
        id: 'sf-chase',
        name: 'Chase Center',
        address: '1 Warriors Way, San Francisco, CA 94158',
        location: {
            lat: 37.7680,
            lng: -122.3877
        }
    },
    {
        id: 'sf-oracle',
        name: 'Oracle Park',
        address: '24 Willie Mays Plaza, San Francisco, CA 94107',
        location: {
            lat: 37.7786,
            lng: -122.3893
        }
    },
    {
        id: 'sf-ggp',
        name: 'Golden Gate Park (Conservatory)',
        address: '100 John F Kennedy Dr, San Francisco, CA 94118',
        location: {
            lat: 37.7726,
            lng: -122.4602
        }
    }
];
const NOMINATIM_USER_AGENT = 'RideHailingWeb/1.0 (https://github.com/ridehailing-web)';
async function reverseGeocodeNominatim(coord, signal) {
    const url = "https://nominatim.openstreetmap.org/reverse?format=json&lat=".concat(encodeURIComponent(String(coord.lat)), "&lon=").concat(encodeURIComponent(String(coord.lng)));
    const res = await fetch(url, {
        signal,
        headers: {
            'User-Agent': NOMINATIM_USER_AGENT,
            Accept: 'application/json'
        }
    });
    if (!res.ok) {
        throw new Error("Nominatim reverse geocoding failed (".concat(res.status, ")"));
    }
    const data = await res.json();
    if (data.display_name && data.display_name.trim().length > 0) {
        return data.display_name;
    }
    return "".concat(coord.lat.toFixed(5), ", ").concat(coord.lng.toFixed(5));
}
function searchPlaces(query) {
    const q = query.trim().toLowerCase();
    if (!q) return BAY_AREA_PLACES;
    return BAY_AREA_PLACES.filter((p)=>p.name.toLowerCase().includes(q) || p.address.toLowerCase().includes(q));
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/store/useRiderStore.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useRiderStore",
    ()=>useRiderStore
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zustand$2f$esm$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/zustand/esm/react.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/schemas.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$places$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/places.ts [app-client] (ecmascript)");
;
;
;
const DEFAULT_RIDER_ID = 'a0000000-0000-4000-8000-000000000001';
const STATIC_INITIAL_LAST_SEEN = Date.parse('2026-11-28T15:55:00.000Z');
const initialNearbyDrivers = {
    'b0000000-0000-4000-8000-000000000001': {
        driverId: 'b0000000-0000-4000-8000-000000000001',
        lat: 37.7918,
        lng: -122.3982,
        bearing: 45,
        speed: 28,
        status: 'ONLINE',
        vehicleClass: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["VehicleClass"].SEDAN,
        lastSeen: STATIC_INITIAL_LAST_SEEN
    },
    'b0000000-0000-4000-8000-000000000002': {
        driverId: 'b0000000-0000-4000-8000-000000000002',
        lat: 37.7852,
        lng: -122.4041,
        bearing: 130,
        speed: 22,
        status: 'ONLINE',
        vehicleClass: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["VehicleClass"].SUV,
        lastSeen: STATIC_INITIAL_LAST_SEEN
    },
    'b0000000-0000-4000-8000-000000000003': {
        driverId: 'b0000000-0000-4000-8000-000000000003',
        lat: 37.7895,
        lng: -122.3910,
        bearing: 310,
        speed: 19,
        status: 'ONLINE',
        vehicleClass: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["VehicleClass"].BIKE,
        lastSeen: STATIC_INITIAL_LAST_SEEN
    }
};
const useRiderStore = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zustand$2f$esm$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["create"])((set)=>({
        riderId: DEFAULT_RIDER_ID,
        pickupAddress: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$places$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BAY_AREA_PLACES"][0].address,
        pickupLocation: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$places$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BAY_AREA_PLACES"][0].location,
        dropoffAddress: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$places$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BAY_AREA_PLACES"][3].address,
        dropoffLocation: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$places$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BAY_AREA_PLACES"][3].location,
        vehicleClass: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["VehicleClass"].SEDAN,
        weather: 'CLEAR',
        wsStatus: 'DISCONNECTED',
        nearbyDrivers: initialNearbyDrivers,
        fareEstimate: null,
        routeInfo: null,
        activeRide: null,
        assignedDriverLocation: null,
        safetyAlerts: [],
        setPickup: (address, location)=>set({
                pickupAddress: address,
                pickupLocation: location
            }),
        setDropoff: (address, location)=>set({
                dropoffAddress: address,
                dropoffLocation: location
            }),
        swapLocations: ()=>set((state)=>({
                    pickupAddress: state.dropoffAddress,
                    pickupLocation: state.dropoffLocation,
                    dropoffAddress: state.pickupAddress,
                    dropoffLocation: state.pickupLocation
                })),
        setVehicleClass: (vehicleClass)=>set({
                vehicleClass
            }),
        setWeather: (weather)=>set({
                weather
            }),
        setWsStatus: (wsStatus)=>set({
                wsStatus
            }),
        setFareEstimate: (fareEstimate)=>set({
                fareEstimate
            }),
        setRouteInfo: (routeInfo)=>set({
                routeInfo
            }),
        upsertNearbyDriver: (driver)=>set((state)=>({
                    nearbyDrivers: {
                        ...state.nearbyDrivers,
                        [driver.driverId]: driver
                    }
                })),
        seedNearbyDrivers: (drivers)=>set(()=>{
                const next = {};
                for (const d of drivers){
                    next[d.driverId] = d;
                }
                return {
                    nearbyDrivers: next
                };
            }),
        setActiveRide: (activeRide)=>set({
                activeRide
            }),
        updateRideStatus: (status, driverId)=>set((state)=>{
                if (!state.activeRide) return state;
                return {
                    activeRide: {
                        ...state.activeRide,
                        status,
                        ...driverId ? {
                            driverId
                        } : {}
                    }
                };
            }),
        updateAssignedDriverTelemetry: (data)=>set({
                assignedDriverLocation: data
            }),
        addSafetyAlert: (alert)=>set((state)=>({
                    safetyAlerts: [
                        alert,
                        ...state.safetyAlerts.filter((a)=>a.id !== alert.id)
                    ].slice(0, 10)
                })),
        resetTrip: ()=>set({
                activeRide: null,
                assignedDriverLocation: null,
                safetyAlerts: []
            })
    }));
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/rider/AddressAutocompleteInput.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AddressAutocompleteInput",
    ()=>AddressAutocompleteInput
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/loader-circle.js [app-client] (ecmascript) <export default as Loader2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/map-pin.js [app-client] (ecmascript) <export default as MapPin>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/search.js [app-client] (ecmascript) <export default as Search>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$places$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/places.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
const DEBOUNCE_MS = 350;
function AddressAutocompleteInput(param) {
    let { label, value, onSelect, dotColor } = param;
    _s();
    const [query, setQuery] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(value);
    const [suggestions, setSuggestions] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [isLoading, setIsLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [searchError, setSearchError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [open, setOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const containerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const skipSearchRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(true);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AddressAutocompleteInput.useEffect": ()=>{
            skipSearchRef.current = true;
            setQuery(value);
            setSuggestions([]);
            setSearchError(null);
        }
    }["AddressAutocompleteInput.useEffect"], [
        value
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AddressAutocompleteInput.useEffect": ()=>{
            const handleClickOutside = {
                "AddressAutocompleteInput.useEffect.handleClickOutside": (e)=>{
                    if (containerRef.current && !containerRef.current.contains(e.target)) {
                        setOpen(false);
                    }
                }
            }["AddressAutocompleteInput.useEffect.handleClickOutside"];
            document.addEventListener('mousedown', handleClickOutside);
            return ({
                "AddressAutocompleteInput.useEffect": ()=>document.removeEventListener('mousedown', handleClickOutside)
            })["AddressAutocompleteInput.useEffect"];
        }
    }["AddressAutocompleteInput.useEffect"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AddressAutocompleteInput.useEffect": ()=>{
            if (skipSearchRef.current) {
                skipSearchRef.current = false;
                return;
            }
            const trimmed = query.trim();
            if (trimmed.length < 2) {
                setSuggestions([]);
                setIsLoading(false);
                setSearchError(null);
                return;
            }
            const controller = new AbortController();
            const timer = setTimeout({
                "AddressAutocompleteInput.useEffect.timer": async ()=>{
                    setIsLoading(true);
                    setSearchError(null);
                    try {
                        const url = "https://nominatim.openstreetmap.org/search?format=json&q=".concat(encodeURIComponent(trimmed), "&limit=5&addressdetails=1");
                        const res = await fetch(url, {
                            signal: controller.signal,
                            headers: {
                                'User-Agent': __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$places$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["NOMINATIM_USER_AGENT"],
                                Accept: 'application/json'
                            }
                        });
                        if (!res.ok) {
                            throw new Error("Geocoding request failed (".concat(res.status, ")"));
                        }
                        const data = await res.json();
                        const mapped = [];
                        for (const item of data){
                            var _item_name, _item_display_name_split_;
                            const lat = parseFloat(item.lat);
                            const lng = parseFloat(item.lon);
                            if (Number.isNaN(lat) || Number.isNaN(lng) || !item.display_name) {
                                continue;
                            }
                            const primaryName = ((_item_name = item.name) === null || _item_name === void 0 ? void 0 : _item_name.trim()) || ((_item_display_name_split_ = item.display_name.split(',')[0]) === null || _item_display_name_split_ === void 0 ? void 0 : _item_display_name_split_.trim()) || item.display_name;
                            mapped.push({
                                id: String(item.place_id),
                                name: primaryName,
                                address: item.display_name,
                                location: {
                                    lat,
                                    lng
                                }
                            });
                        }
                        setSuggestions(mapped);
                    } catch (err) {
                        if (err.name === 'AbortError') {
                            return;
                        }
                        setSuggestions([]);
                        setSearchError('Unable to fetch locations right now.');
                    } finally{
                        if (!controller.signal.aborted) {
                            setIsLoading(false);
                        }
                    }
                }
            }["AddressAutocompleteInput.useEffect.timer"], DEBOUNCE_MS);
            return ({
                "AddressAutocompleteInput.useEffect": ()=>{
                    clearTimeout(timer);
                    controller.abort();
                }
            })["AddressAutocompleteInput.useEffect"];
        }
    }["AddressAutocompleteInput.useEffect"], [
        query
    ]);
    const handleChoose = (place)=>{
        skipSearchRef.current = true;
        setQuery(place.address);
        setSuggestions([]);
        setSearchError(null);
        setOpen(false);
        onSelect(place.address, place.location);
    };
    const trimmedQuery = query.trim();
    const showDropdown = open && (isLoading || searchError !== null || suggestions.length > 0 || trimmedQuery.length >= 2);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: containerRef,
        className: "relative",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                className: "mb-1 block text-[11px] font-semibold uppercase tracking-wider text-slate-400",
                children: label
            }, void 0, false, {
                fileName: "[project]/src/components/rider/AddressAutocompleteInput.tsx",
                lineNumber: 154,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative flex items-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "absolute left-3 h-2.5 w-2.5 rounded-full ".concat(dotColor === 'emerald' ? 'bg-emerald-400 ring-4 ring-emerald-400/20' : 'bg-rose-400 ring-4 ring-rose-400/20')
                    }, void 0, false, {
                        fileName: "[project]/src/components/rider/AddressAutocompleteInput.tsx",
                        lineNumber: 158,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        type: "text",
                        value: query,
                        onFocus: ()=>setOpen(true),
                        onChange: (e)=>{
                            skipSearchRef.current = false;
                            setQuery(e.target.value);
                            setOpen(true);
                        },
                        placeholder: "Search ".concat(label.toLowerCase(), "..."),
                        className: "w-full rounded-xl border border-slate-700/80 bg-slate-900/90 py-2.5 pl-9 pr-9 text-sm text-white placeholder-slate-500 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
                    }, void 0, false, {
                        fileName: "[project]/src/components/rider/AddressAutocompleteInput.tsx",
                        lineNumber: 165,
                        columnNumber: 9
                    }, this),
                    isLoading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
                        className: "pointer-events-none absolute right-3 h-4 w-4 animate-spin text-indigo-400"
                    }, void 0, false, {
                        fileName: "[project]/src/components/rider/AddressAutocompleteInput.tsx",
                        lineNumber: 178,
                        columnNumber: 11
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__["Search"], {
                        className: "pointer-events-none absolute right-3 h-4 w-4 text-slate-500"
                    }, void 0, false, {
                        fileName: "[project]/src/components/rider/AddressAutocompleteInput.tsx",
                        lineNumber: 180,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/rider/AddressAutocompleteInput.tsx",
                lineNumber: 157,
                columnNumber: 7
            }, this),
            showDropdown && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute left-0 right-0 top-full z-30 mt-1.5 max-h-60 overflow-y-auto rounded-xl border border-slate-700 bg-slate-900/95 p-1.5 shadow-2xl backdrop-blur",
                children: [
                    isLoading && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-2 px-2.5 py-2 text-xs text-slate-400",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
                                className: "h-3.5 w-3.5 animate-spin text-indigo-400"
                            }, void 0, false, {
                                fileName: "[project]/src/components/rider/AddressAutocompleteInput.tsx",
                                lineNumber: 188,
                                columnNumber: 15
                            }, this),
                            "Searching OpenStreetMap..."
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/rider/AddressAutocompleteInput.tsx",
                        lineNumber: 187,
                        columnNumber: 13
                    }, this),
                    !isLoading && searchError && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "px-2.5 py-2 text-xs text-rose-400",
                        children: searchError
                    }, void 0, false, {
                        fileName: "[project]/src/components/rider/AddressAutocompleteInput.tsx",
                        lineNumber: 194,
                        columnNumber: 13
                    }, this),
                    !isLoading && !searchError && suggestions.length === 0 && trimmedQuery.length >= 2 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "px-2.5 py-2 text-xs text-slate-400",
                        children: "No matching locations found."
                    }, void 0, false, {
                        fileName: "[project]/src/components/rider/AddressAutocompleteInput.tsx",
                        lineNumber: 198,
                        columnNumber: 13
                    }, this),
                    suggestions.map((place)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            onClick: ()=>handleChoose(place),
                            className: "flex w-full items-start gap-2.5 rounded-lg px-2.5 py-2 text-left transition hover:bg-slate-800",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__["MapPin"], {
                                    className: "mt-0.5 h-4 w-4 shrink-0 text-indigo-400"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/rider/AddressAutocompleteInput.tsx",
                                    lineNumber: 210,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "min-w-0",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "truncate text-xs font-semibold text-white",
                                            children: place.name
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/rider/AddressAutocompleteInput.tsx",
                                            lineNumber: 212,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "truncate text-[11px] text-slate-400",
                                            children: place.address
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/rider/AddressAutocompleteInput.tsx",
                                            lineNumber: 213,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/rider/AddressAutocompleteInput.tsx",
                                    lineNumber: 211,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, place.id, true, {
                            fileName: "[project]/src/components/rider/AddressAutocompleteInput.tsx",
                            lineNumber: 204,
                            columnNumber: 13
                        }, this))
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/rider/AddressAutocompleteInput.tsx",
                lineNumber: 185,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/rider/AddressAutocompleteInput.tsx",
        lineNumber: 153,
        columnNumber: 5
    }, this);
}
_s(AddressAutocompleteInput, "M7J5+pLJhnn9CjMCV7tM8REJ7N8=");
_c = AddressAutocompleteInput;
var _c;
__turbopack_context__.k.register(_c, "AddressAutocompleteInput");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/rider/BookingPanel.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "BookingPanel",
    ()=>BookingPanel
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useMutation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@tanstack/react-query/build/modern/useMutation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useQuery$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@tanstack/react-query/build/modern/useQuery.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$down$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpDown$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-up-down.js [app-client] (ecmascript) <export default as ArrowUpDown>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bike$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Bike$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/bike.js [app-client] (ecmascript) <export default as Bike>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$car$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Car$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/car.js [app-client] (ecmascript) <export default as Car>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$car$2d$front$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CarFront$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/car-front.js [app-client] (ecmascript) <export default as CarFront>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$flame$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Flame$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/flame.js [app-client] (ecmascript) <export default as Flame>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/loader-circle.js [app-client] (ecmascript) <export default as Loader2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2d$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ShieldCheck$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/shield-check.js [app-client] (ecmascript) <export default as ShieldCheck>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/sparkles.js [app-client] (ecmascript) <export default as Sparkles>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2d$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/api-client.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/geo.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/schemas.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$useRiderStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/useRiderStore.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$rider$2f$AddressAutocompleteInput$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/rider/AddressAutocompleteInput.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
;
;
;
const VEHICLE_OPTIONS = [
    {
        type: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["VehicleClass"].BIKE,
        label: 'Moto Bike',
        subtitle: 'Fastest through city traffic',
        etaMin: 2,
        rates: {
            base: 2.0,
            perKm: 0.8,
            perMin: 0.15
        },
        Icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bike$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Bike$3e$__["Bike"]
    },
    {
        type: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["VehicleClass"].SEDAN,
        label: 'Comfort Sedan',
        subtitle: '4 seats · Everyday rides',
        etaMin: 4,
        rates: {
            base: 4.0,
            perKm: 1.5,
            perMin: 0.25
        },
        Icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$car$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Car$3e$__["Car"]
    },
    {
        type: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["VehicleClass"].SUV,
        label: 'Executive SUV',
        subtitle: '6 seats · Extra luggage space',
        etaMin: 6,
        rates: {
            base: 7.0,
            perKm: 2.5,
            perMin: 0.4
        },
        Icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$car$2d$front$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CarFront$3e$__["CarFront"]
    }
];
function computeLocalFallbackEstimate(pickup, dropoff, vehicleClass, weather, nearbyCount, routeMetrics) {
    const distanceKm = routeMetrics ? Math.max(0.1, routeMetrics.distanceKm) : Math.max(0.5, (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["haversineDistanceKm"])(pickup, dropoff));
    const estDurationMins = routeMetrics ? Math.max(1, routeMetrics.durationMinutes) : Math.max(4, Math.round(distanceKm / 28 * 60));
    const opt = VEHICLE_OPTIONS.find((v)=>v.type === vehicleClass) || VEHICLE_OPTIONS[1];
    const weatherMult = weather === 'STORM' ? 1.45 : weather === 'SNOW' ? 1.3 : weather === 'RAIN' ? 1.15 : 1.0;
    const demand = 5;
    const supply = Math.max(1, nearbyCount);
    const rawElast = demand > supply ? 1.0 + 0.5 * ((demand - supply) / (supply + 1)) : 1.0;
    const surgeMultiplier = Math.min(3.5, Math.max(1.0, Math.round(rawElast * weatherMult * 100) / 100));
    const distanceFare = Math.round(opt.rates.perKm * distanceKm * 100) / 100;
    const timeFare = Math.round(opt.rates.perMin * estDurationMins * 100) / 100;
    const rawFare = opt.rates.base + distanceFare + timeFare;
    const finalFare = Math.round(rawFare * surgeMultiplier * 100) / 100;
    return {
        distanceKm: Math.round(distanceKm * 100) / 100,
        estimatedDurationMinutes: estDurationMins,
        vehicleClass,
        baseFare: opt.rates.base,
        distanceFare,
        timeFare,
        surgeMultiplier,
        isSurgeActive: surgeMultiplier > 1.0,
        surgeJustification: surgeMultiplier > 1.0 ? "High demand in H3 cell (".concat(weather.toLowerCase(), " conditions)") : 'Normal supply-demand balance',
        finalFare,
        currency: 'USD'
    };
}
function BookingPanel(param) {
    let { onRideCreated } = param;
    _s();
    const { riderId, pickupAddress, pickupLocation, dropoffAddress, dropoffLocation, vehicleClass, weather, nearbyDrivers, routeInfo, setPickup, setDropoff, swapLocations, setVehicleClass, setWeather, setFareEstimate, setActiveRide } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$useRiderStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRiderStore"])();
    const nearbyCount = Object.keys(nearbyDrivers).length;
    var _routeInfo_distanceKm, _routeInfo_durationMinutes;
    const { data: estimate, isFetching: estimating } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useQuery$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQuery"])({
        queryKey: [
            'pricing-estimate',
            pickupLocation,
            dropoffLocation,
            vehicleClass,
            weather,
            (_routeInfo_distanceKm = routeInfo === null || routeInfo === void 0 ? void 0 : routeInfo.distanceKm) !== null && _routeInfo_distanceKm !== void 0 ? _routeInfo_distanceKm : null,
            (_routeInfo_durationMinutes = routeInfo === null || routeInfo === void 0 ? void 0 : routeInfo.durationMinutes) !== null && _routeInfo_durationMinutes !== void 0 ? _routeInfo_durationMinutes : null
        ],
        queryFn: {
            "BookingPanel.useQuery": async ()=>{
                try {
                    const res = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2d$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiClient"].estimatePricing({
                        pickupLocation,
                        dropoffLocation,
                        vehicleClass,
                        weather,
                        distanceKm: routeInfo === null || routeInfo === void 0 ? void 0 : routeInfo.distanceKm,
                        durationMinutes: routeInfo === null || routeInfo === void 0 ? void 0 : routeInfo.durationMinutes
                    });
                    // Apply OSRM road distance & duration to fare breakdown when available
                    if (routeInfo) {
                        const opt = VEHICLE_OPTIONS.find({
                            "BookingPanel.useQuery": (v)=>v.type === vehicleClass
                        }["BookingPanel.useQuery"]) || VEHICLE_OPTIONS[1];
                        const distanceKm = Math.max(0.1, routeInfo.distanceKm);
                        const durationMinutes = Math.max(1, routeInfo.durationMinutes);
                        const distanceFare = Math.round(opt.rates.perKm * distanceKm * 100) / 100;
                        const timeFare = Math.round(opt.rates.perMin * durationMinutes * 100) / 100;
                        const finalFare = Math.round((res.baseFare + distanceFare + timeFare) * res.surgeMultiplier * 100) / 100;
                        return {
                            ...res,
                            distanceKm,
                            estimatedDurationMinutes: durationMinutes,
                            distanceFare,
                            timeFare,
                            finalFare
                        };
                    }
                    return res;
                } catch (e) {
                    return computeLocalFallbackEstimate(pickupLocation, dropoffLocation, vehicleClass, weather, nearbyCount, routeInfo);
                }
            }
        }["BookingPanel.useQuery"]
    });
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "BookingPanel.useEffect": ()=>{
            if (estimate) {
                setFareEstimate(estimate);
            }
        }
    }["BookingPanel.useEffect"], [
        estimate,
        setFareEstimate
    ]);
    const requestMutation = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useMutation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMutation"])({
        mutationFn: {
            "BookingPanel.useMutation[requestMutation]": async ()=>{
                try {
                    return await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2d$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiClient"].requestRide({
                        riderId,
                        pickupAddress,
                        pickupLocation,
                        dropoffAddress,
                        dropoffLocation,
                        vehicleClass
                    });
                } catch (e) {
                    // Fallback local simulation if backend is offline
                    const est = estimate || computeLocalFallbackEstimate(pickupLocation, dropoffLocation, vehicleClass, weather, nearbyCount, routeInfo);
                    const simRide = {
                        id: crypto.randomUUID(),
                        riderId,
                        driverId: null,
                        status: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RideStatus"].SEARCHING_DRIVER,
                        pickupAddress,
                        pickupLocation,
                        dropoffAddress,
                        dropoffLocation,
                        vehicleClass,
                        otp: String(Math.floor(1000 + Math.random() * 9000)),
                        fareBreakdown: {
                            baseFare: est.baseFare,
                            perKmRate: 1.5,
                            distanceKm: est.distanceKm,
                            distanceFare: est.distanceFare,
                            perMinRate: 0.25,
                            durationMin: est.estimatedDurationMinutes,
                            timeFare: est.timeFare,
                            surgeMultiplier: est.surgeMultiplier,
                            totalFare: est.finalFare,
                            currency: 'USD'
                        },
                        createdAt: new Date().toISOString()
                    };
                    return simRide;
                }
            }
        }["BookingPanel.useMutation[requestMutation]"],
        onSuccess: {
            "BookingPanel.useMutation[requestMutation]": (ride)=>{
                setActiveRide(ride);
                onRideCreated(ride);
            }
        }["BookingPanel.useMutation[requestMutation]"]
    });
    var _estimate_finalFare_toFixed;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex h-full flex-col justify-between overflow-y-auto p-5",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "space-y-5",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center justify-between",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                        className: "text-lg font-bold text-white",
                                        children: "Book a Ride"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/rider/BookingPanel.tsx",
                                        lineNumber: 250,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-xs text-slate-400",
                                        children: "Real-time Redlock dispatch & H3 dynamic pricing"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/rider/BookingPanel.tsx",
                                        lineNumber: 251,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/rider/BookingPanel.tsx",
                                lineNumber: 249,
                                columnNumber: 11
                            }, this),
                            (estimate === null || estimate === void 0 ? void 0 : estimate.isSurgeActive) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-1.5 rounded-full border border-amber-500/40 bg-amber-500/15 px-3 py-1 text-xs font-bold text-amber-300",
                                title: estimate.surgeJustification,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$flame$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Flame$3e$__["Flame"], {
                                        className: "h-3.5 w-3.5 text-amber-400"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/rider/BookingPanel.tsx",
                                        lineNumber: 260,
                                        columnNumber: 15
                                    }, this),
                                    estimate.surgeMultiplier.toFixed(2),
                                    "x Surge"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/rider/BookingPanel.tsx",
                                lineNumber: 256,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/rider/BookingPanel.tsx",
                        lineNumber: 248,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "relative space-y-3 rounded-2xl border border-slate-800 bg-slate-900/60 p-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$rider$2f$AddressAutocompleteInput$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AddressAutocompleteInput"], {
                                label: "Pickup Location",
                                value: pickupAddress,
                                onSelect: setPickup,
                                dotColor: "emerald"
                            }, void 0, false, {
                                fileName: "[project]/src/components/rider/BookingPanel.tsx",
                                lineNumber: 268,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex justify-end",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    onClick: swapLocations,
                                    className: "flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-800/80 px-2.5 py-1 text-[11px] font-medium text-slate-300 transition hover:bg-slate-700 hover:text-white",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$down$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpDown$3e$__["ArrowUpDown"], {
                                            className: "h-3 w-3"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/rider/BookingPanel.tsx",
                                            lineNumber: 281,
                                            columnNumber: 15
                                        }, this),
                                        "Swap"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/rider/BookingPanel.tsx",
                                    lineNumber: 276,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/rider/BookingPanel.tsx",
                                lineNumber: 275,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$rider$2f$AddressAutocompleteInput$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AddressAutocompleteInput"], {
                                label: "Dropoff Destination",
                                value: dropoffAddress,
                                onSelect: setDropoff,
                                dotColor: "rose"
                            }, void 0, false, {
                                fileName: "[project]/src/components/rider/BookingPanel.tsx",
                                lineNumber: 286,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/rider/BookingPanel.tsx",
                        lineNumber: 267,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900/40 px-3.5 py-2.5",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-2 text-xs text-slate-300",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__["Sparkles"], {
                                        className: "h-3.5 w-3.5 text-indigo-400"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/rider/BookingPanel.tsx",
                                        lineNumber: 297,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "H3 Weather Signal"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/rider/BookingPanel.tsx",
                                        lineNumber: 298,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/rider/BookingPanel.tsx",
                                lineNumber: 296,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex gap-1",
                                children: [
                                    'CLEAR',
                                    'RAIN',
                                    'STORM'
                                ].map((w)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        onClick: ()=>setWeather(w),
                                        className: "rounded-md px-2 py-1 text-[10px] font-semibold transition ".concat(weather === w ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-400 hover:text-slate-200'),
                                        children: w
                                    }, w, false, {
                                        fileName: "[project]/src/components/rider/BookingPanel.tsx",
                                        lineNumber: 302,
                                        columnNumber: 15
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/components/rider/BookingPanel.tsx",
                                lineNumber: 300,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/rider/BookingPanel.tsx",
                        lineNumber: 295,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center justify-between",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-xs font-semibold uppercase tracking-wider text-slate-400",
                                        children: "Select Vehicle Class"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/rider/BookingPanel.tsx",
                                        lineNumber: 321,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-[11px] text-slate-400",
                                        children: [
                                            nearbyCount,
                                            " active drivers nearby"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/rider/BookingPanel.tsx",
                                        lineNumber: 324,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/rider/BookingPanel.tsx",
                                lineNumber: 320,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "space-y-2",
                                children: VEHICLE_OPTIONS.map((opt)=>{
                                    const selected = vehicleClass === opt.type;
                                    const Icon = opt.Icon;
                                    var _estimate_distanceKm;
                                    // Preview fare for each option based on current estimate distance
                                    const dist = (_estimate_distanceKm = estimate === null || estimate === void 0 ? void 0 : estimate.distanceKm) !== null && _estimate_distanceKm !== void 0 ? _estimate_distanceKm : 2.4;
                                    var _estimate_estimatedDurationMinutes;
                                    const mins = (_estimate_estimatedDurationMinutes = estimate === null || estimate === void 0 ? void 0 : estimate.estimatedDurationMinutes) !== null && _estimate_estimatedDurationMinutes !== void 0 ? _estimate_estimatedDurationMinutes : 7;
                                    var _estimate_surgeMultiplier;
                                    const mult = (_estimate_surgeMultiplier = estimate === null || estimate === void 0 ? void 0 : estimate.surgeMultiplier) !== null && _estimate_surgeMultiplier !== void 0 ? _estimate_surgeMultiplier : 1.0;
                                    const previewFare = Math.round((opt.rates.base + opt.rates.perKm * dist + opt.rates.perMin * mins) * mult * 100) / 100;
                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        onClick: ()=>setVehicleClass(opt.type),
                                        className: "flex w-full items-center justify-between rounded-xl border p-3.5 text-left transition ".concat(selected ? 'border-indigo-500 bg-indigo-500/10 ring-1 ring-indigo-500/40' : 'border-slate-800 bg-slate-900/50 hover:border-slate-700 hover:bg-slate-900'),
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center gap-3",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex h-10 w-10 items-center justify-center rounded-xl ".concat(selected ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-300'),
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {
                                                            className: "h-5 w-5"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/rider/BookingPanel.tsx",
                                                            lineNumber: 361,
                                                            columnNumber: 23
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/rider/BookingPanel.tsx",
                                                        lineNumber: 356,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex items-center gap-2",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "text-sm font-semibold text-white",
                                                                        children: opt.label
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/rider/BookingPanel.tsx",
                                                                        lineNumber: 365,
                                                                        columnNumber: 25
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "rounded bg-slate-800 px-1.5 py-0.5 text-[10px] font-medium text-slate-300",
                                                                        children: [
                                                                            opt.etaMin,
                                                                            " min"
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/src/components/rider/BookingPanel.tsx",
                                                                        lineNumber: 366,
                                                                        columnNumber: 25
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/rider/BookingPanel.tsx",
                                                                lineNumber: 364,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-[11px] text-slate-400",
                                                                children: opt.subtitle
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/rider/BookingPanel.tsx",
                                                                lineNumber: 370,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/rider/BookingPanel.tsx",
                                                        lineNumber: 363,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/rider/BookingPanel.tsx",
                                                lineNumber: 355,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "text-right",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "text-sm font-bold text-white",
                                                        children: [
                                                            "$",
                                                            (selected && estimate ? estimate.finalFare : previewFare).toFixed(2)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/rider/BookingPanel.tsx",
                                                        lineNumber: 374,
                                                        columnNumber: 21
                                                    }, this),
                                                    mult > 1.0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "text-[10px] font-medium text-amber-400",
                                                        children: [
                                                            "incl. ",
                                                            mult.toFixed(2),
                                                            "x surge"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/rider/BookingPanel.tsx",
                                                        lineNumber: 378,
                                                        columnNumber: 23
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/rider/BookingPanel.tsx",
                                                lineNumber: 373,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, opt.type, true, {
                                        fileName: "[project]/src/components/rider/BookingPanel.tsx",
                                        lineNumber: 345,
                                        columnNumber: 17
                                    }, this);
                                })
                            }, void 0, false, {
                                fileName: "[project]/src/components/rider/BookingPanel.tsx",
                                lineNumber: 329,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/rider/BookingPanel.tsx",
                        lineNumber: 319,
                        columnNumber: 9
                    }, this),
                    estimate && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "rounded-xl border border-slate-800 bg-slate-900/50 p-3.5 text-xs",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mb-2 flex items-center justify-between font-semibold text-slate-200",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "Upfront Fare Breakdown"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/rider/BookingPanel.tsx",
                                        lineNumber: 393,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "font-mono text-slate-400",
                                        children: [
                                            estimate.distanceKm,
                                            " km · ~",
                                            estimate.estimatedDurationMinutes,
                                            " min"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/rider/BookingPanel.tsx",
                                        lineNumber: 394,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/rider/BookingPanel.tsx",
                                lineNumber: 392,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "space-y-1 text-slate-400",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex justify-between",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: "Base Fare"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/rider/BookingPanel.tsx",
                                                lineNumber: 400,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: [
                                                    "$",
                                                    estimate.baseFare.toFixed(2)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/rider/BookingPanel.tsx",
                                                lineNumber: 401,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/rider/BookingPanel.tsx",
                                        lineNumber: 399,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex justify-between",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: "Distance & Time"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/rider/BookingPanel.tsx",
                                                lineNumber: 404,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: [
                                                    "$",
                                                    (estimate.distanceFare + estimate.timeFare).toFixed(2)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/rider/BookingPanel.tsx",
                                                lineNumber: 405,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/rider/BookingPanel.tsx",
                                        lineNumber: 403,
                                        columnNumber: 15
                                    }, this),
                                    estimate.isSurgeActive && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex justify-between text-amber-300",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: [
                                                    "Dynamic Surge (",
                                                    estimate.surgeMultiplier.toFixed(2),
                                                    "x)"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/rider/BookingPanel.tsx",
                                                lineNumber: 409,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: estimate.surgeJustification
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/rider/BookingPanel.tsx",
                                                lineNumber: 410,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/rider/BookingPanel.tsx",
                                        lineNumber: 408,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "mt-2 flex justify-between border-t border-slate-800 pt-2 text-sm font-bold text-white",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: "Total Estimate"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/rider/BookingPanel.tsx",
                                                lineNumber: 414,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: [
                                                    "$",
                                                    estimate.finalFare.toFixed(2)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/rider/BookingPanel.tsx",
                                                lineNumber: 415,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/rider/BookingPanel.tsx",
                                        lineNumber: 413,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/rider/BookingPanel.tsx",
                                lineNumber: 398,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/rider/BookingPanel.tsx",
                        lineNumber: 391,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/rider/BookingPanel.tsx",
                lineNumber: 246,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mt-5 border-t border-slate-800 pt-4",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    type: "button",
                    disabled: requestMutation.isPending || estimating,
                    onClick: ()=>requestMutation.mutate(),
                    className: "flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 py-3.5 text-sm font-bold text-white shadow-lg shadow-indigo-600/25 transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-60",
                    children: requestMutation.isPending ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
                                className: "h-4 w-4 animate-spin"
                            }, void 0, false, {
                                fileName: "[project]/src/components/rider/BookingPanel.tsx",
                                lineNumber: 432,
                                columnNumber: 15
                            }, this),
                            "Dispatching via Redlock..."
                        ]
                    }, void 0, true) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2d$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ShieldCheck$3e$__["ShieldCheck"], {
                                className: "h-4 w-4"
                            }, void 0, false, {
                                fileName: "[project]/src/components/rider/BookingPanel.tsx",
                                lineNumber: 437,
                                columnNumber: 15
                            }, this),
                            "Request ",
                            vehicleClass,
                            " · $",
                            (_estimate_finalFare_toFixed = estimate === null || estimate === void 0 ? void 0 : estimate.finalFare.toFixed(2)) !== null && _estimate_finalFare_toFixed !== void 0 ? _estimate_finalFare_toFixed : '--'
                        ]
                    }, void 0, true)
                }, void 0, false, {
                    fileName: "[project]/src/components/rider/BookingPanel.tsx",
                    lineNumber: 424,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/rider/BookingPanel.tsx",
                lineNumber: 423,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/rider/BookingPanel.tsx",
        lineNumber: 245,
        columnNumber: 5
    }, this);
}
_s(BookingPanel, "nY/CNR3xS1+PWPvwg3T23FMcnXI=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$useRiderStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRiderStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useQuery$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQuery"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useMutation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMutation"]
    ];
});
_c = BookingPanel;
var _c;
__turbopack_context__.k.register(_c, "BookingPanel");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/rider/LiveTripTracker.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "LiveTripTracker",
    ()=>LiveTripTracker
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$triangle$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertTriangle$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/triangle-alert.js [app-client] (ecmascript) <export default as AlertTriangle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-check.js [app-client] (ecmascript) <export default as CheckCircle2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$key$2d$round$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__KeyRound$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/key-round.js [app-client] (ecmascript) <export default as KeyRound>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/map-pin.js [app-client] (ecmascript) <export default as MapPin>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Navigation$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/navigation.js [app-client] (ecmascript) <export default as Navigation>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$phone$2d$call$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__PhoneCall$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/phone-call.js [app-client] (ecmascript) <export default as PhoneCall>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$radar$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Radar$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/radar.js [app-client] (ecmascript) <export default as Radar>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ShieldAlert$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/shield-alert.js [app-client] (ecmascript) <export default as ShieldAlert>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__XCircle$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-x.js [app-client] (ecmascript) <export default as XCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2d$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/api-client.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/schemas.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$useRiderStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/useRiderStore.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
const STATUS_STEPS = [
    {
        status: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RideStatus"].SEARCHING_DRIVER,
        label: 'Matching Driver'
    },
    {
        status: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RideStatus"].ACCEPTED,
        label: 'Driver En Route'
    },
    {
        status: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RideStatus"].ARRIVED_AT_PICKUP,
        label: 'Arrived at Pickup'
    },
    {
        status: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RideStatus"].IN_TRANSIT,
        label: 'In Transit'
    },
    {
        status: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RideStatus"].COMPLETED,
        label: 'Completed'
    }
];
function LiveTripTracker(param) {
    let { onUntrack } = param;
    _s();
    const { activeRide, assignedDriverLocation, safetyAlerts, updateRideStatus, resetTrip } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$useRiderStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRiderStore"])();
    const [cancelling, setCancelling] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    if (!activeRide) return null;
    const isSearching = activeRide.status === __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RideStatus"].REQUESTED || activeRide.status === __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RideStatus"].SEARCHING_DRIVER;
    const isCompleted = activeRide.status === __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RideStatus"].COMPLETED;
    const isCancelled = activeRide.status === __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RideStatus"].CANCELLED;
    const currentStepIdx = STATUS_STEPS.findIndex((s)=>s.status === activeRide.status);
    const handleCancel = async ()=>{
        setCancelling(true);
        try {
            await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2d$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiClient"].cancelRide(activeRide.id);
        } catch (e) {
        // Fallback local state transition if backend offline
        } finally{
            updateRideStatus(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RideStatus"].CANCELLED);
            onUntrack(activeRide.id);
            setCancelling(false);
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex h-full flex-col justify-between overflow-y-auto p-5",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "space-y-5",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center justify-between",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "inline-flex items-center gap-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/15 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-indigo-300",
                                        children: activeRide.status.replace(/_/g, ' ')
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/rider/LiveTripTracker.tsx",
                                        lineNumber: 71,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        className: "mt-1.5 text-lg font-bold text-white",
                                        children: isSearching ? 'Finding your nearest driver...' : isCompleted ? 'Trip Completed' : isCancelled ? 'Trip Cancelled' : activeRide.status === __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RideStatus"].ARRIVED_AT_PICKUP ? 'Driver is at your pickup pin' : activeRide.status === __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RideStatus"].IN_TRANSIT ? 'Heading to destination' : 'Driver is on the way'
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/rider/LiveTripTracker.tsx",
                                        lineNumber: 74,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/rider/LiveTripTracker.tsx",
                                lineNumber: 70,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "font-mono text-xs text-slate-500",
                                children: [
                                    "#",
                                    activeRide.id.slice(0, 8)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/rider/LiveTripTracker.tsx",
                                lineNumber: 88,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/rider/LiveTripTracker.tsx",
                        lineNumber: 69,
                        columnNumber: 9
                    }, this),
                    safetyAlerts.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "rounded-xl border border-rose-500/50 bg-rose-500/15 p-3.5 text-xs text-rose-200 shadow-lg",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-start gap-2.5",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ShieldAlert$3e$__["ShieldAlert"], {
                                    className: "mt-0.5 h-5 w-5 shrink-0 text-rose-400 animate-pulse"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/rider/LiveTripTracker.tsx",
                                    lineNumber: 97,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "font-bold text-rose-300",
                                            children: [
                                                "Safety Corridor Alert · ",
                                                safetyAlerts[0].type.replace(/_/g, ' ')
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/rider/LiveTripTracker.tsx",
                                            lineNumber: 99,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "mt-0.5 text-[11px] text-rose-200/90",
                                            children: safetyAlerts[0].details.deviationMeters ? "Vehicle deviated ".concat(safetyAlerts[0].details.deviationMeters, "m from planned corridor.") : "Unscheduled stationary stop detected (".concat(safetyAlerts[0].details.stoppedDurationSeconds, "s).")
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/rider/LiveTripTracker.tsx",
                                            lineNumber: 102,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/rider/LiveTripTracker.tsx",
                                    lineNumber: 98,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/rider/LiveTripTracker.tsx",
                            lineNumber: 96,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/rider/LiveTripTracker.tsx",
                        lineNumber: 95,
                        columnNumber: 11
                    }, this),
                    isSearching && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-col items-center justify-center rounded-2xl border border-slate-800 bg-slate-900/60 py-10 text-center",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "relative flex h-24 w-24 items-center justify-center",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "absolute inset-0 rounded-full bg-indigo-500/20 animate-ping"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/rider/LiveTripTracker.tsx",
                                        lineNumber: 116,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "absolute inset-3 rounded-full border border-indigo-400/40 animate-pulse"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/rider/LiveTripTracker.tsx",
                                        lineNumber: 117,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex h-14 w-14 items-center justify-center rounded-full bg-indigo-600 text-white shadow-xl shadow-indigo-600/30",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$radar$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Radar$3e$__["Radar"], {
                                            className: "h-7 w-7 animate-spin",
                                            style: {
                                                animationDuration: '4s'
                                            }
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/rider/LiveTripTracker.tsx",
                                            lineNumber: 119,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/rider/LiveTripTracker.tsx",
                                        lineNumber: 118,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/rider/LiveTripTracker.tsx",
                                lineNumber: 115,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "mt-4 text-sm font-semibold text-white",
                                children: [
                                    "Broadcasting to nearby ",
                                    activeRide.vehicleClass,
                                    " drivers"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/rider/LiveTripTracker.tsx",
                                lineNumber: 122,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "mt-1 max-w-xs text-xs text-slate-400",
                                children: "Multi-factor Hungarian & Redlock matcher evaluating ETA, rating, and heading alignment."
                            }, void 0, false, {
                                fileName: "[project]/src/components/rider/LiveTripTracker.tsx",
                                lineNumber: 125,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/rider/LiveTripTracker.tsx",
                        lineNumber: 114,
                        columnNumber: 11
                    }, this),
                    activeRide.otp && !isCompleted && !isCancelled && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center justify-between",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center gap-2.5",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-400",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$key$2d$round$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__KeyRound$3e$__["KeyRound"], {
                                                className: "h-5 w-5"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/rider/LiveTripTracker.tsx",
                                                lineNumber: 137,
                                                columnNumber: 19
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/rider/LiveTripTracker.tsx",
                                            lineNumber: 136,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "text-xs font-semibold text-emerald-300",
                                                    children: "Pickup Verification OTP"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/rider/LiveTripTracker.tsx",
                                                    lineNumber: 140,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "text-[11px] text-emerald-200/70",
                                                    children: "Share this code with your driver to start trip"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/rider/LiveTripTracker.tsx",
                                                    lineNumber: 143,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/rider/LiveTripTracker.tsx",
                                            lineNumber: 139,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/rider/LiveTripTracker.tsx",
                                    lineNumber: 135,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex gap-1.5",
                                    children: activeRide.otp.split('').map((digit, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "flex h-10 w-8 items-center justify-center rounded-lg border border-emerald-500/40 bg-slate-950 font-mono text-lg font-extrabold text-white shadow-inner",
                                            children: digit
                                        }, idx, false, {
                                            fileName: "[project]/src/components/rider/LiveTripTracker.tsx",
                                            lineNumber: 150,
                                            columnNumber: 19
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/src/components/rider/LiveTripTracker.tsx",
                                    lineNumber: 148,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/rider/LiveTripTracker.tsx",
                            lineNumber: 134,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/rider/LiveTripTracker.tsx",
                        lineNumber: 133,
                        columnNumber: 11
                    }, this),
                    !isSearching && activeRide.driverId && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "rounded-2xl border border-slate-800 bg-slate-900/70 p-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center justify-between",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center gap-3",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex h-11 w-11 items-center justify-center rounded-full bg-indigo-600/20 text-sm font-bold text-indigo-300 ring-1 ring-indigo-500/40",
                                                children: "DR"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/rider/LiveTripTracker.tsx",
                                                lineNumber: 167,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "text-sm font-bold text-white",
                                                        children: [
                                                            "Driver #",
                                                            activeRide.driverId.slice(-6)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/rider/LiveTripTracker.tsx",
                                                        lineNumber: 171,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "text-xs text-slate-400",
                                                        children: [
                                                            activeRide.vehicleClass,
                                                            " · 4.94 ★ · Verified Partner"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/rider/LiveTripTracker.tsx",
                                                        lineNumber: 174,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/rider/LiveTripTracker.tsx",
                                                lineNumber: 170,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/rider/LiveTripTracker.tsx",
                                        lineNumber: 166,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        className: "flex h-9 w-9 items-center justify-center rounded-xl border border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700",
                                        title: "Emergency / Driver Contact",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$phone$2d$call$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__PhoneCall$3e$__["PhoneCall"], {
                                            className: "h-4 w-4"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/rider/LiveTripTracker.tsx",
                                            lineNumber: 184,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/rider/LiveTripTracker.tsx",
                                        lineNumber: 179,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/rider/LiveTripTracker.tsx",
                                lineNumber: 165,
                                columnNumber: 13
                            }, this),
                            assignedDriverLocation && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mt-3 flex items-center justify-between rounded-xl bg-slate-950/70 px-3 py-2 font-mono text-[11px] text-slate-300",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "flex items-center gap-1.5",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Navigation$3e$__["Navigation"], {
                                                className: "h-3.5 w-3.5 text-indigo-400",
                                                style: {
                                                    transform: "rotate(".concat(assignedDriverLocation.bearing, "deg)")
                                                }
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/rider/LiveTripTracker.tsx",
                                                lineNumber: 191,
                                                columnNumber: 19
                                            }, this),
                                            assignedDriverLocation.lat.toFixed(4),
                                            ", ",
                                            assignedDriverLocation.lng.toFixed(4)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/rider/LiveTripTracker.tsx",
                                        lineNumber: 190,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: [
                                            assignedDriverLocation.speed.toFixed(1),
                                            " km/h"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/rider/LiveTripTracker.tsx",
                                        lineNumber: 197,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/rider/LiveTripTracker.tsx",
                                lineNumber: 189,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/rider/LiveTripTracker.tsx",
                        lineNumber: 164,
                        columnNumber: 11
                    }, this),
                    !isCancelled && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "rounded-2xl border border-slate-800 bg-slate-900/40 p-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400",
                                children: "Trip State Machine"
                            }, void 0, false, {
                                fileName: "[project]/src/components/rider/LiveTripTracker.tsx",
                                lineNumber: 206,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "space-y-2.5",
                                children: STATUS_STEPS.map((step, idx)=>{
                                    const done = currentStepIdx >= idx;
                                    const active = currentStepIdx === idx;
                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center gap-3 text-xs",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold ".concat(done ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-500'),
                                                children: done ? '✓' : idx + 1
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/rider/LiveTripTracker.tsx",
                                                lineNumber: 215,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: active ? 'font-bold text-white' : done ? 'text-slate-300' : 'text-slate-500',
                                                children: step.label
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/rider/LiveTripTracker.tsx",
                                                lineNumber: 224,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, step.status, true, {
                                        fileName: "[project]/src/components/rider/LiveTripTracker.tsx",
                                        lineNumber: 214,
                                        columnNumber: 19
                                    }, this);
                                })
                            }, void 0, false, {
                                fileName: "[project]/src/components/rider/LiveTripTracker.tsx",
                                lineNumber: 209,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/rider/LiveTripTracker.tsx",
                        lineNumber: 205,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-2 rounded-2xl border border-slate-800 bg-slate-900/40 p-4 text-xs",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-start gap-2.5",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__["MapPin"], {
                                        className: "mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/rider/LiveTripTracker.tsx",
                                        lineNumber: 245,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-slate-300",
                                        children: activeRide.pickupAddress
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/rider/LiveTripTracker.tsx",
                                        lineNumber: 246,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/rider/LiveTripTracker.tsx",
                                lineNumber: 244,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-start gap-2.5",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__["MapPin"], {
                                        className: "mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-400"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/rider/LiveTripTracker.tsx",
                                        lineNumber: 249,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-slate-300",
                                        children: activeRide.dropoffAddress
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/rider/LiveTripTracker.tsx",
                                        lineNumber: 250,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/rider/LiveTripTracker.tsx",
                                lineNumber: 248,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mt-2 flex items-center justify-between border-t border-slate-800 pt-2.5 font-semibold",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-slate-400",
                                        children: "Locked Fare"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/rider/LiveTripTracker.tsx",
                                        lineNumber: 253,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-sm text-white",
                                        children: [
                                            "$",
                                            activeRide.fareBreakdown.totalFare.toFixed(2),
                                            " ",
                                            activeRide.fareBreakdown.currency
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/rider/LiveTripTracker.tsx",
                                        lineNumber: 254,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/rider/LiveTripTracker.tsx",
                                lineNumber: 252,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/rider/LiveTripTracker.tsx",
                        lineNumber: 243,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/rider/LiveTripTracker.tsx",
                lineNumber: 67,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mt-5 space-y-2 border-t border-slate-800 pt-4",
                children: !isCompleted && !isCancelled ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    type: "button",
                    disabled: cancelling,
                    onClick: handleCancel,
                    className: "flex w-full items-center justify-center gap-2 rounded-xl border border-rose-500/40 bg-rose-500/10 py-3 text-xs font-bold text-rose-300 transition hover:bg-rose-500/20 disabled:opacity-50",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__XCircle$3e$__["XCircle"], {
                            className: "h-4 w-4"
                        }, void 0, false, {
                            fileName: "[project]/src/components/rider/LiveTripTracker.tsx",
                            lineNumber: 270,
                            columnNumber: 13
                        }, this),
                        cancelling ? 'Cancelling...' : 'Cancel Ride'
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/rider/LiveTripTracker.tsx",
                    lineNumber: 264,
                    columnNumber: 11
                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    type: "button",
                    onClick: ()=>{
                        onUntrack(activeRide.id);
                        resetTrip();
                    },
                    className: "flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 py-3 text-sm font-bold text-white transition hover:bg-indigo-500",
                    children: [
                        isCompleted ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__["CheckCircle2"], {
                            className: "h-4 w-4"
                        }, void 0, false, {
                            fileName: "[project]/src/components/rider/LiveTripTracker.tsx",
                            lineNumber: 283,
                            columnNumber: 15
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$triangle$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertTriangle$3e$__["AlertTriangle"], {
                            className: "h-4 w-4"
                        }, void 0, false, {
                            fileName: "[project]/src/components/rider/LiveTripTracker.tsx",
                            lineNumber: 285,
                            columnNumber: 15
                        }, this),
                        "Book Another Ride"
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/rider/LiveTripTracker.tsx",
                    lineNumber: 274,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/rider/LiveTripTracker.tsx",
                lineNumber: 262,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/rider/LiveTripTracker.tsx",
        lineNumber: 66,
        columnNumber: 5
    }, this);
}
_s(LiveTripTracker, "1S0cr6HUT/CD+xSLDpCkYZK5zOg=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$useRiderStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRiderStore"]
    ];
});
_c = LiveTripTracker;
var _c;
__turbopack_context__.k.register(_c, "LiveTripTracker");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/ws-client.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "RideWebSocketClient",
    ()=>RideWebSocketClient
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_define_property.js [app-client] (ecmascript)");
;
const WS_BASE_URL = ("TURBOPACK compile-time value", "ws://localhost:4000") || 'ws://localhost:4000';
class RideWebSocketClient {
    connect() {
        var _this_callbacks_onStatusChange, _this_callbacks;
        if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
        if (this.ws && (this.ws.readyState === WebSocket.OPEN || this.ws.readyState === WebSocket.CONNECTING)) {
            return;
        }
        this.manuallyClosed = false;
        (_this_callbacks_onStatusChange = (_this_callbacks = this.callbacks).onStatusChange) === null || _this_callbacks_onStatusChange === void 0 ? void 0 : _this_callbacks_onStatusChange.call(_this_callbacks, this.reconnectAttempts > 0 ? 'RECONNECTING' : 'CONNECTING');
        const paramKey = this.channel === 'rider' ? 'riderId' : 'driverId';
        const url = "".concat(WS_BASE_URL, "/ws/").concat(this.channel, "?").concat(paramKey, "=").concat(encodeURIComponent(this.userId));
        try {
            this.ws = new WebSocket(url);
            this.ws.onopen = ()=>{
                var _this_callbacks_onStatusChange, _this_callbacks, _this_ws;
                this.reconnectAttempts = 0;
                (_this_callbacks_onStatusChange = (_this_callbacks = this.callbacks).onStatusChange) === null || _this_callbacks_onStatusChange === void 0 ? void 0 : _this_callbacks_onStatusChange.call(_this_callbacks, 'CONNECTED');
                this.startHeartbeat();
                while(this.pendingMessages.length > 0 && ((_this_ws = this.ws) === null || _this_ws === void 0 ? void 0 : _this_ws.readyState) === WebSocket.OPEN){
                    const msg = this.pendingMessages.shift();
                    if (msg) this.ws.send(msg);
                }
            };
            this.ws.onmessage = (event)=>{
                try {
                    var _this_callbacks_onMessage, _this_callbacks;
                    const parsed = JSON.parse(String(event.data));
                    (_this_callbacks_onMessage = (_this_callbacks = this.callbacks).onMessage) === null || _this_callbacks_onMessage === void 0 ? void 0 : _this_callbacks_onMessage.call(_this_callbacks, parsed);
                } catch (e) {
                // Ignore malformed JSON frames
                }
            };
            this.ws.onclose = ()=>{
                var _this_callbacks_onStatusChange, _this_callbacks;
                this.stopHeartbeat();
                (_this_callbacks_onStatusChange = (_this_callbacks = this.callbacks).onStatusChange) === null || _this_callbacks_onStatusChange === void 0 ? void 0 : _this_callbacks_onStatusChange.call(_this_callbacks, 'DISCONNECTED');
                if (!this.manuallyClosed) {
                    this.scheduleReconnect();
                }
            };
            this.ws.onerror = ()=>{
            // Error triggers onclose which handles backoff reconnect
            };
        } catch (e) {
            var _this_callbacks_onStatusChange1, _this_callbacks1;
            (_this_callbacks_onStatusChange1 = (_this_callbacks1 = this.callbacks).onStatusChange) === null || _this_callbacks_onStatusChange1 === void 0 ? void 0 : _this_callbacks_onStatusChange1.call(_this_callbacks1, 'DISCONNECTED');
            if (!this.manuallyClosed) {
                this.scheduleReconnect();
            }
        }
    }
    startHeartbeat() {
        this.stopHeartbeat();
        this.heartbeatTimer = setInterval(()=>{
            this.send({
                type: 'PING'
            });
        }, 15000);
    }
    stopHeartbeat() {
        if (this.heartbeatTimer) {
            clearInterval(this.heartbeatTimer);
            this.heartbeatTimer = null;
        }
    }
    scheduleReconnect() {
        var _this_callbacks_onStatusChange, _this_callbacks;
        if (this.reconnectAttempts >= this.maxReconnectAttempts) {
            return;
        }
        const delayMs = Math.min(1000 * Math.pow(2, this.reconnectAttempts), 15000);
        this.reconnectAttempts += 1;
        (_this_callbacks_onStatusChange = (_this_callbacks = this.callbacks).onStatusChange) === null || _this_callbacks_onStatusChange === void 0 ? void 0 : _this_callbacks_onStatusChange.call(_this_callbacks, 'RECONNECTING');
        this.reconnectTimer = setTimeout(()=>{
            this.connect();
        }, delayMs);
    }
    send(payload) {
        const serialized = JSON.stringify(payload);
        if (this.ws && this.ws.readyState === WebSocket.OPEN) {
            this.ws.send(serialized);
        } else {
            if (this.pendingMessages.length < 20) {
                this.pendingMessages.push(serialized);
            }
        }
    }
    subscribeNearby(lat, lng) {
        let radiusKm = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : 5, vehicleClass = arguments.length > 3 ? arguments[3] : void 0;
        this.send({
            type: 'SUBSCRIBE_NEARBY',
            lat,
            lng,
            radiusKm,
            ...vehicleClass ? {
                vehicleClass
            } : {}
        });
    }
    trackTrip(rideId, driverId) {
        this.send({
            type: 'TRACK_TRIP',
            rideId,
            ...driverId ? {
                driverId
            } : {}
        });
    }
    untrackTrip(rideId) {
        this.send({
            type: 'UNTRACK_TRIP',
            rideId
        });
    }
    disconnect() {
        var _this_callbacks_onStatusChange, _this_callbacks;
        this.manuallyClosed = true;
        this.stopHeartbeat();
        if (this.reconnectTimer) {
            clearTimeout(this.reconnectTimer);
            this.reconnectTimer = null;
        }
        if (this.ws) {
            this.ws.close();
            this.ws = null;
        }
        (_this_callbacks_onStatusChange = (_this_callbacks = this.callbacks).onStatusChange) === null || _this_callbacks_onStatusChange === void 0 ? void 0 : _this_callbacks_onStatusChange.call(_this_callbacks, 'DISCONNECTED');
    }
    constructor(channel, userId, callbacks){
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "channel", void 0);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "userId", void 0);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "callbacks", void 0);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "ws", void 0);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "reconnectAttempts", void 0);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "maxReconnectAttempts", void 0);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "reconnectTimer", void 0);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "heartbeatTimer", void 0);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "manuallyClosed", void 0);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "pendingMessages", void 0);
        this.channel = channel;
        this.userId = userId;
        this.callbacks = callbacks;
        this.ws = null;
        this.reconnectAttempts = 0;
        this.maxReconnectAttempts = 8;
        this.reconnectTimer = null;
        this.heartbeatTimer = null;
        this.manuallyClosed = false;
        this.pendingMessages = [];
    }
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/app/page.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>RiderBookingPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useQuery$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@tanstack/react-query/build/modern/useQuery.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Navbar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Navbar.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$map$2f$FleetMap$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/map/FleetMap.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$rider$2f$BookingPanel$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/rider/BookingPanel.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$rider$2f$LiveTripTracker$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/rider/LiveTripTracker.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2d$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/api-client.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/geo.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$places$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/places.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/schemas.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$ws$2d$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/ws-client.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$useRiderStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/useRiderStore.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
;
;
;
;
;
;
;
function RiderBookingPage() {
    _s();
    const { riderId, pickupLocation, dropoffLocation, vehicleClass, wsStatus, nearbyDrivers, activeRide, assignedDriverLocation, setPickup, setDropoff, setRouteInfo, setWsStatus, upsertNearbyDriver, seedNearbyDrivers, updateRideStatus, updateAssignedDriverTelemetry, addSafetyAlert } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$useRiderStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRiderStore"])();
    const [backendReachable, setBackendReachable] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [pinMode, setPinMode] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('pickup');
    const [isReverseGeocoding, setIsReverseGeocoding] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const wsClientRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const reverseGeoAbortRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    // Fetch live OSRM road route geometry, distance & duration whenever pickup/dropoff change
    const { data: osrmRoute } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useQuery$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQuery"])({
        queryKey: [
            'osrm-route',
            pickupLocation.lat,
            pickupLocation.lng,
            dropoffLocation.lat,
            dropoffLocation.lng
        ],
        queryFn: {
            "RiderBookingPage.useQuery": async (param)=>{
                let { signal } = param;
                try {
                    return await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["fetchOsrmRoute"])(pickupLocation, dropoffLocation, signal);
                } catch (e) {
                    return null;
                }
            }
        }["RiderBookingPage.useQuery"],
        staleTime: 60_000,
        retry: 1
    });
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "RiderBookingPage.useEffect": ()=>{
            setRouteInfo(osrmRoute !== null && osrmRoute !== void 0 ? osrmRoute : null);
        }
    }["RiderBookingPage.useEffect"], [
        osrmRoute,
        setRouteInfo
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "RiderBookingPage.useEffect": ()=>{
            return ({
                "RiderBookingPage.useEffect": ()=>{
                    var _reverseGeoAbortRef_current;
                    (_reverseGeoAbortRef_current = reverseGeoAbortRef.current) === null || _reverseGeoAbortRef_current === void 0 ? void 0 : _reverseGeoAbortRef_current.abort();
                }
            })["RiderBookingPage.useEffect"];
        }
    }["RiderBookingPage.useEffect"], []);
    const handleMapClick = async (coord)=>{
        var _reverseGeoAbortRef_current;
        if (activeRide) return;
        (_reverseGeoAbortRef_current = reverseGeoAbortRef.current) === null || _reverseGeoAbortRef_current === void 0 ? void 0 : _reverseGeoAbortRef_current.abort();
        const controller = new AbortController();
        reverseGeoAbortRef.current = controller;
        const targetMode = pinMode;
        const fallbackLabel = "".concat(coord.lat.toFixed(5), ", ").concat(coord.lng.toFixed(5));
        if (targetMode === 'pickup') {
            setPickup(fallbackLabel, coord);
            setPinMode('dropoff');
        } else {
            setDropoff(fallbackLabel, coord);
        }
        setIsReverseGeocoding(true);
        try {
            const address = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$places$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["reverseGeocodeNominatim"])(coord, controller.signal);
            if (controller.signal.aborted) return;
            if (targetMode === 'pickup') {
                setPickup(address, coord);
            } else {
                setDropoff(address, coord);
            }
        } catch (e) {
        // Keep coordinate label fallback if reverse geocoding fails or is aborted
        } finally{
            if (!controller.signal.aborted) {
                setIsReverseGeocoding(false);
            }
        }
    };
    // Check backend health
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useQuery$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQuery"])({
        queryKey: [
            'backend-health'
        ],
        queryFn: {
            "RiderBookingPage.useQuery": async ()=>{
                try {
                    const res = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2d$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiClient"].checkHealth();
                    setBackendReachable(res.status === 'UP');
                    return res;
                } catch (e) {
                    setBackendReachable(false);
                    return null;
                }
            }
        }["RiderBookingPage.useQuery"],
        refetchInterval: 15_000
    });
    // Fetch nearby drivers via REST on pickup/vehicleClass change
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useQuery$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQuery"])({
        queryKey: [
            'nearby-drivers',
            pickupLocation.lat,
            pickupLocation.lng,
            vehicleClass
        ],
        queryFn: {
            "RiderBookingPage.useQuery": async ()=>{
                try {
                    const res = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2d$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiClient"].getNearbyDrivers({
                        lat: pickupLocation.lat,
                        lng: pickupLocation.lng,
                        radiusKm: 5,
                        vehicleClass
                    });
                    if (res.drivers.length > 0) {
                        seedNearbyDrivers(res.drivers);
                    }
                    return res;
                } catch (e) {
                    return null;
                }
            }
        }["RiderBookingPage.useQuery"]
    });
    // WebSocket lifecycle for /ws/rider
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "RiderBookingPage.useEffect": ()=>{
            const client = new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$ws$2d$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RideWebSocketClient"]('rider', riderId, {
                onStatusChange: {
                    "RiderBookingPage.useEffect": (status)=>setWsStatus(status)
                }["RiderBookingPage.useEffect"],
                onMessage: {
                    "RiderBookingPage.useEffect": (msg)=>{
                        if (msg.type === 'AREA_TELEMETRY') {
                            upsertNearbyDriver({
                                driverId: msg.driverId,
                                lat: msg.lat,
                                lng: msg.lng,
                                bearing: msg.bearing,
                                speed: msg.speed,
                                status: 'ONLINE',
                                vehicleClass: msg.vehicleClass,
                                lastSeen: msg.timestamp
                            });
                        } else if (msg.type === 'TRIP_TELEMETRY') {
                            updateAssignedDriverTelemetry({
                                lat: msg.lat,
                                lng: msg.lng,
                                bearing: msg.bearing,
                                speed: msg.speed
                            });
                        } else if (msg.type === 'RIDE_ACCEPTED') {
                            updateRideStatus(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RideStatus"].ACCEPTED, msg.driverId);
                        } else if (msg.type === 'RIDE_STATUS_UPDATE') {
                            updateRideStatus(msg.status, msg.driverId);
                        } else if (msg.type === 'SAFETY_CORRIDOR_DEVIATION' || msg.type === 'SAFETY_UNSCHEDULED_STOP') {
                            addSafetyAlert(msg);
                        }
                    }
                }["RiderBookingPage.useEffect"]
            });
            client.connect();
            wsClientRef.current = client;
            return ({
                "RiderBookingPage.useEffect": ()=>{
                    client.disconnect();
                    wsClientRef.current = null;
                }
            })["RiderBookingPage.useEffect"];
        }
    }["RiderBookingPage.useEffect"], [
        riderId,
        setWsStatus,
        upsertNearbyDriver,
        updateRideStatus,
        updateAssignedDriverTelemetry,
        addSafetyAlert
    ]);
    // Subscribe to nearby H3 area whenever pickup or vehicleClass changes
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "RiderBookingPage.useEffect": ()=>{
            var _wsClientRef_current;
            (_wsClientRef_current = wsClientRef.current) === null || _wsClientRef_current === void 0 ? void 0 : _wsClientRef_current.subscribeNearby(pickupLocation.lat, pickupLocation.lng, 5, vehicleClass);
        }
    }["RiderBookingPage.useEffect"], [
        pickupLocation.lat,
        pickupLocation.lng,
        vehicleClass
    ]);
    const handleRideCreated = (ride)=>{
        var _wsClientRef_current;
        (_wsClientRef_current = wsClientRef.current) === null || _wsClientRef_current === void 0 ? void 0 : _wsClientRef_current.trackTrip(ride.id, ride.driverId || undefined);
    };
    const handleUntrack = (rideId)=>{
        var _wsClientRef_current;
        (_wsClientRef_current = wsClientRef.current) === null || _wsClientRef_current === void 0 ? void 0 : _wsClientRef_current.untrackTrip(rideId);
    };
    const driverList = Object.values(nearbyDrivers);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex h-screen w-screen flex-col overflow-hidden bg-[#0a0d14]",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Navbar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Navbar"], {
                wsStatus: wsStatus,
                backendReachable: backendReachable
            }, void 0, false, {
                fileName: "[project]/src/app/page.tsx",
                lineNumber: 219,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                className: "flex flex-1 flex-col overflow-hidden lg:flex-row",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
                        className: "h-[52vh] w-full shrink-0 border-b border-slate-800 bg-slate-950/90 lg:h-full lg:w-[440px] lg:border-b-0 lg:border-r",
                        children: activeRide ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$rider$2f$LiveTripTracker$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LiveTripTracker"], {
                            onUntrack: handleUntrack
                        }, void 0, false, {
                            fileName: "[project]/src/app/page.tsx",
                            lineNumber: 225,
                            columnNumber: 13
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$rider$2f$BookingPanel$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BookingPanel"], {
                            onRideCreated: handleRideCreated
                        }, void 0, false, {
                            fileName: "[project]/src/app/page.tsx",
                            lineNumber: 227,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/app/page.tsx",
                        lineNumber: 223,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "relative flex-1",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$map$2f$FleetMap$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FleetMap"], {
                            center: {
                                lat: (pickupLocation.lat + dropoffLocation.lat) / 2,
                                lng: (pickupLocation.lng + dropoffLocation.lng) / 2
                            },
                            pickupLocation: pickupLocation,
                            dropoffLocation: dropoffLocation,
                            routeCoordinates: osrmRoute === null || osrmRoute === void 0 ? void 0 : osrmRoute.coordinates,
                            drivers: driverList,
                            assignedDriver: assignedDriverLocation,
                            showH3Overlay: false,
                            mode: "rider",
                            onMapClick: !activeRide ? handleMapClick : undefined,
                            pinMode: pinMode,
                            onPinModeChange: setPinMode,
                            isReverseGeocoding: isReverseGeocoding
                        }, void 0, false, {
                            fileName: "[project]/src/app/page.tsx",
                            lineNumber: 233,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/app/page.tsx",
                        lineNumber: 232,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/page.tsx",
                lineNumber: 221,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/page.tsx",
        lineNumber: 218,
        columnNumber: 5
    }, this);
}
_s(RiderBookingPage, "a7N3qpjwDWci4gTkN7kEHSq+xoQ=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$useRiderStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRiderStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useQuery$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQuery"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useQuery$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQuery"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useQuery$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQuery"]
    ];
});
_c = RiderBookingPage;
var _c;
__turbopack_context__.k.register(_c, "RiderBookingPage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_3a6705f4._.js.map