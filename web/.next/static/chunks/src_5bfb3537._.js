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
"[project]/src/components/admin/SurgeAnalyticsChart.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "SurgeAnalyticsChart",
    ()=>SurgeAnalyticsChart
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$component$2f$ResponsiveContainer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/recharts/es6/component/ResponsiveContainer.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$chart$2f$ComposedChart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/recharts/es6/chart/ComposedChart.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$Area$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/recharts/es6/cartesian/Area.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$Line$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/recharts/es6/cartesian/Line.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$XAxis$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/recharts/es6/cartesian/XAxis.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$YAxis$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/recharts/es6/cartesian/YAxis.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$component$2f$Tooltip$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/recharts/es6/component/Tooltip.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$CartesianGrid$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/recharts/es6/cartesian/CartesianGrid.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$activity$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Activity$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/activity.js [app-client] (ecmascript) <export default as Activity>");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
function SurgeAnalyticsChart(param) {
    let { data } = param;
    _s();
    const [isMounted, setIsMounted] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "SurgeAnalyticsChart.useEffect": ()=>{
            setIsMounted(true);
        }
    }["SurgeAnalyticsChart.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex h-full flex-col rounded-2xl border border-slate-800 bg-slate-950/80 p-4",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mb-3 flex items-center justify-between",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$activity$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Activity$3e$__["Activity"], {
                                className: "h-4 w-4 text-indigo-400"
                            }, void 0, false, {
                                fileName: "[project]/src/components/admin/SurgeAnalyticsChart.tsx",
                                lineNumber: 31,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                className: "text-xs font-bold uppercase tracking-wider text-slate-200",
                                children: "H3 Supply-Demand & Surge Elasticity"
                            }, void 0, false, {
                                fileName: "[project]/src/components/admin/SurgeAnalyticsChart.tsx",
                                lineNumber: 32,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/admin/SurgeAnalyticsChart.tsx",
                        lineNumber: 30,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-3 text-[11px] text-slate-400",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "flex items-center gap-1",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "h-2 w-2 rounded-full bg-indigo-400"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/admin/SurgeAnalyticsChart.tsx",
                                        lineNumber: 38,
                                        columnNumber: 13
                                    }, this),
                                    " Demand"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/admin/SurgeAnalyticsChart.tsx",
                                lineNumber: 37,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "flex items-center gap-1",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "h-2 w-2 rounded-full bg-emerald-400"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/admin/SurgeAnalyticsChart.tsx",
                                        lineNumber: 41,
                                        columnNumber: 13
                                    }, this),
                                    " Supply"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/admin/SurgeAnalyticsChart.tsx",
                                lineNumber: 40,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "flex items-center gap-1",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "h-2 w-2 rounded-full bg-amber-400"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/admin/SurgeAnalyticsChart.tsx",
                                        lineNumber: 44,
                                        columnNumber: 13
                                    }, this),
                                    " Avg Surge"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/admin/SurgeAnalyticsChart.tsx",
                                lineNumber: 43,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/admin/SurgeAnalyticsChart.tsx",
                        lineNumber: 36,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/admin/SurgeAnalyticsChart.tsx",
                lineNumber: 29,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "h-44 w-full",
                children: isMounted ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$component$2f$ResponsiveContainer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ResponsiveContainer"], {
                    width: "100%",
                    height: "100%",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$chart$2f$ComposedChart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ComposedChart"], {
                        data: data,
                        margin: {
                            top: 5,
                            right: 10,
                            left: -20,
                            bottom: 0
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("defs", {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("linearGradient", {
                                    id: "demandGrad",
                                    x1: "0",
                                    y1: "0",
                                    x2: "0",
                                    y2: "1",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                                            offset: "5%",
                                            stopColor: "#6366f1",
                                            stopOpacity: 0.35
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/admin/SurgeAnalyticsChart.tsx",
                                            lineNumber: 55,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                                            offset: "95%",
                                            stopColor: "#6366f1",
                                            stopOpacity: 0
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/admin/SurgeAnalyticsChart.tsx",
                                            lineNumber: 56,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/admin/SurgeAnalyticsChart.tsx",
                                    lineNumber: 54,
                                    columnNumber: 17
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/admin/SurgeAnalyticsChart.tsx",
                                lineNumber: 53,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$CartesianGrid$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CartesianGrid"], {
                                strokeDasharray: "3 3",
                                stroke: "rgba(148,163,184,0.1)"
                            }, void 0, false, {
                                fileName: "[project]/src/components/admin/SurgeAnalyticsChart.tsx",
                                lineNumber: 59,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$XAxis$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["XAxis"], {
                                dataKey: "time",
                                stroke: "#64748b",
                                fontSize: 10,
                                tickLine: false
                            }, void 0, false, {
                                fileName: "[project]/src/components/admin/SurgeAnalyticsChart.tsx",
                                lineNumber: 60,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$YAxis$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["YAxis"], {
                                yAxisId: "left",
                                stroke: "#64748b",
                                fontSize: 10,
                                tickLine: false
                            }, void 0, false, {
                                fileName: "[project]/src/components/admin/SurgeAnalyticsChart.tsx",
                                lineNumber: 61,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$YAxis$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["YAxis"], {
                                yAxisId: "right",
                                orientation: "right",
                                domain: [
                                    1,
                                    3.5
                                ],
                                stroke: "#f59e0b",
                                fontSize: 10,
                                tickLine: false
                            }, void 0, false, {
                                fileName: "[project]/src/components/admin/SurgeAnalyticsChart.tsx",
                                lineNumber: 62,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$component$2f$Tooltip$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Tooltip"], {
                                contentStyle: {
                                    backgroundColor: '#0f172a',
                                    borderColor: '#334155',
                                    borderRadius: '0.75rem',
                                    fontSize: '11px',
                                    color: '#f8fafc'
                                }
                            }, void 0, false, {
                                fileName: "[project]/src/components/admin/SurgeAnalyticsChart.tsx",
                                lineNumber: 70,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$Area$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Area"], {
                                yAxisId: "left",
                                type: "monotone",
                                dataKey: "demandRequests",
                                name: "Demand",
                                stroke: "#6366f1",
                                fill: "url(#demandGrad)",
                                strokeWidth: 2
                            }, void 0, false, {
                                fileName: "[project]/src/components/admin/SurgeAnalyticsChart.tsx",
                                lineNumber: 79,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$Line$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Line"], {
                                yAxisId: "left",
                                type: "monotone",
                                dataKey: "activeDrivers",
                                name: "Supply",
                                stroke: "#10b981",
                                strokeWidth: 2,
                                dot: false
                            }, void 0, false, {
                                fileName: "[project]/src/components/admin/SurgeAnalyticsChart.tsx",
                                lineNumber: 88,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$Line$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Line"], {
                                yAxisId: "right",
                                type: "monotone",
                                dataKey: "avgSurge",
                                name: "Surge (x)",
                                stroke: "#f59e0b",
                                strokeWidth: 2,
                                dot: {
                                    r: 3,
                                    fill: '#f59e0b'
                                }
                            }, void 0, false, {
                                fileName: "[project]/src/components/admin/SurgeAnalyticsChart.tsx",
                                lineNumber: 97,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/admin/SurgeAnalyticsChart.tsx",
                        lineNumber: 52,
                        columnNumber: 13
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/admin/SurgeAnalyticsChart.tsx",
                    lineNumber: 51,
                    columnNumber: 11
                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "h-full w-full rounded-xl bg-slate-900/40"
                }, void 0, false, {
                    fileName: "[project]/src/components/admin/SurgeAnalyticsChart.tsx",
                    lineNumber: 109,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/admin/SurgeAnalyticsChart.tsx",
                lineNumber: 49,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/admin/SurgeAnalyticsChart.tsx",
        lineNumber: 28,
        columnNumber: 5
    }, this);
}
_s(SurgeAnalyticsChart, "h7njlszr1nxUzrk46zHyBTBrvgI=");
_c = SurgeAnalyticsChart;
var _c;
__turbopack_context__.k.register(_c, "SurgeAnalyticsChart");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/store/useAdminStore.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MARANDAHALLI_CENTER",
    ()=>MARANDAHALLI_CENTER,
    "useAdminStore",
    ()=>useAdminStore
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zustand$2f$esm$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/zustand/esm/react.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/schemas.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/geo.ts [app-client] (ecmascript)");
;
;
;
const MARANDAHALLI_CENTER = {
    lat: 12.3712,
    lng: 78.0067
};
const STATIC_BASE_TIME_MS = Date.parse('2026-11-28T15:55:00.000Z');
function buildInitialH3Cells() {
    const centerCell = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getH3Cell"])(MARANDAHALLI_CENTER.lat, MARANDAHALLI_CENTER.lng, 8);
    const ring1 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$geo$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getH3KRing"])(centerCell, 2);
    const cells = {};
    ring1.forEach((h3Index, idx)=>{
        // Realistic spatial distribution of surge multipliers (1.0x to 3.5x)
        const demand = (idx * 3 + 2) % 14;
        const supply = (idx + 2) % 6 + 1;
        const raw = demand > supply ? 1.0 + 0.5 * ((demand - supply) / (supply + 1)) : 1.0;
        const surgeMultiplier = Math.min(3.5, Math.max(1.0, Math.round(raw * 100) / 100));
        cells[h3Index] = {
            h3Index,
            surgeMultiplier,
            demand,
            supply,
            weather: idx % 7 === 0 ? 'RAIN' : 'CLEAR'
        };
    });
    return cells;
}
const INITIAL_FLEET = {
    'b0000000-0000-4000-8000-000000000001': {
        driverId: 'b0000000-0000-4000-8000-000000000001',
        lat: 12.3748,
        lng: 78.0094,
        bearing: 45,
        speed: 32,
        status: 'ONLINE',
        vehicleClass: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["VehicleClass"].SEDAN,
        lastSeen: STATIC_BASE_TIME_MS
    },
    'b0000000-0000-4000-8000-000000000002': {
        driverId: 'b0000000-0000-4000-8000-000000000002',
        lat: 12.3704,
        lng: 78.0048,
        bearing: 130,
        speed: 24,
        status: 'BUSY',
        vehicleClass: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["VehicleClass"].SUV,
        rideId: 'c0000000-0000-4000-8000-000000000101',
        lastSeen: STATIC_BASE_TIME_MS
    },
    'b0000000-0000-4000-8000-000000000003': {
        driverId: 'b0000000-0000-4000-8000-000000000003',
        lat: 12.3765,
        lng: 78.0121,
        bearing: 310,
        speed: 21,
        status: 'ONLINE',
        vehicleClass: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["VehicleClass"].BIKE,
        lastSeen: STATIC_BASE_TIME_MS
    },
    'b0000000-0000-4000-8000-000000000004': {
        driverId: 'b0000000-0000-4000-8000-000000000004',
        lat: 12.3662,
        lng: 77.9992,
        bearing: 85,
        speed: 41,
        status: 'BUSY',
        vehicleClass: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["VehicleClass"].SEDAN,
        rideId: 'c0000000-0000-4000-8000-000000000102',
        lastSeen: STATIC_BASE_TIME_MS
    },
    'b0000000-0000-4000-8000-000000000005': {
        driverId: 'b0000000-0000-4000-8000-000000000005',
        lat: 12.3638,
        lng: 78.0116,
        bearing: 215,
        speed: 0.8,
        status: 'BUSY',
        vehicleClass: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["VehicleClass"].SUV,
        rideId: 'c0000000-0000-4000-8000-000000000103',
        lastSeen: STATIC_BASE_TIME_MS
    },
    'b0000000-0000-4000-8000-000000000006': {
        driverId: 'b0000000-0000-4000-8000-000000000006',
        lat: 12.3802,
        lng: 78.0018,
        bearing: 175,
        speed: 29,
        status: 'ONLINE',
        vehicleClass: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["VehicleClass"].SEDAN,
        lastSeen: STATIC_BASE_TIME_MS
    }
};
const INITIAL_ALERTS = [
    {
        id: 'alert-dev-101',
        rideId: 'c0000000-0000-4000-8000-000000000102',
        driverId: 'b0000000-0000-4000-8000-000000000004',
        type: 'SAFETY_CORRIDOR_DEVIATION',
        severity: 'HIGH',
        details: {
            deviationMeters: 742,
            currentLocation: {
                lat: 12.3662,
                lng: 77.9992
            },
            speed: 41
        },
        timestamp: Date.parse('2026-11-28T15:54:15.000Z')
    },
    {
        id: 'alert-stop-102',
        rideId: 'c0000000-0000-4000-8000-000000000103',
        driverId: 'b0000000-0000-4000-8000-000000000005',
        type: 'SAFETY_UNSCHEDULED_STOP',
        severity: 'CRITICAL',
        details: {
            stoppedDurationSeconds: 342,
            currentLocation: {
                lat: 12.3638,
                lng: 78.0116
            },
            speed: 0.8
        },
        timestamp: Date.parse('2026-11-28T15:54:42.000Z')
    }
];
const INITIAL_TICKETS = [
    {
        id: 'ticket-auto-01',
        userId: 'a0000000-0000-4000-8000-000000000001',
        rideId: 'c0000000-0000-4000-8000-000000000102',
        complaintText: 'Driver took an unexpected detour off Main Road and overcharged me.',
        status: 'REFUNDED',
        resolutionNotes: 'Verified 742m route corridor deviation via telemetry audit. Automated 50% fare refund ($14.20) credited to wallet.',
        refundIssued: 14.2,
        auditLog: [
            'Called tool lookupRideDetails(c0000000-...-102)',
            'Called tool lookupTelemetryAudit -> Found SAFETY_CORRIDOR_DEVIATION (742m)',
            'Called tool issueRefund($14.20) [Within $50.00 AI ceiling]'
        ],
        createdAt: Date.parse('2026-11-28T15:53:00.000Z')
    },
    {
        id: 'ticket-esc-02',
        userId: 'a0000000-0000-4000-8000-000000000009',
        rideId: 'c0000000-0000-4000-8000-000000000103',
        complaintText: 'Vehicle has been stopped near Palacode Highway for 6 minutes, I feel unsafe and want a full $68.50 refund.',
        status: 'ESCALATED',
        resolutionNotes: 'Escalated to Tier-2 Human Operations: Requested refund ($68.50) exceeds $50.00 automated ceiling + CRITICAL unscheduled stop detected.',
        refundIssued: 0,
        auditLog: [
            'Called tool lookupRideDetails(c0000000-...-103)',
            'Called tool lookupTelemetryAudit -> Found SAFETY_UNSCHEDULED_STOP (342s)',
            'Policy guardrail triggered: Amount > $50.00 ceiling. Called escalateToHuman().'
        ],
        createdAt: Date.parse('2026-11-28T15:54:45.000Z')
    }
];
const INITIAL_METRICS = [
    {
        time: '15:35',
        activeDrivers: 42,
        demandRequests: 38,
        avgSurge: 1.12
    },
    {
        time: '15:40',
        activeDrivers: 44,
        demandRequests: 51,
        avgSurge: 1.35
    },
    {
        time: '15:45',
        activeDrivers: 41,
        demandRequests: 63,
        avgSurge: 1.68
    },
    {
        time: '15:50',
        activeDrivers: 46,
        demandRequests: 58,
        avgSurge: 1.44
    },
    {
        time: '15:55',
        activeDrivers: 49,
        demandRequests: 72,
        avgSurge: 1.79
    }
];
const useAdminStore = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zustand$2f$esm$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["create"])((set)=>({
        wsStatus: 'DISCONNECTED',
        fleetDrivers: INITIAL_FLEET,
        surgeCells: buildInitialH3Cells(),
        safetyAlerts: INITIAL_ALERTS,
        inspectedAlert: null,
        supportTickets: INITIAL_TICKETS,
        metricsHistory: INITIAL_METRICS,
        setWsStatus: (wsStatus)=>set({
                wsStatus
            }),
        upsertDriverTelemetry: (driver)=>set((state)=>({
                    fleetDrivers: {
                        ...state.fleetDrivers,
                        [driver.driverId]: driver
                    }
                })),
        seedFleetDrivers: (drivers)=>set(()=>{
                const next = {};
                for (const d of drivers){
                    next[d.driverId] = d;
                }
                return {
                    fleetDrivers: next
                };
            }),
        tickSimulation: ()=>set((state)=>{
                const updatedDrivers = {};
                const minLat = 12.345;
                const maxLat = 12.398;
                const minLng = 77.98;
                const maxLng = 78.035;
                for (const [id, d] of Object.entries(state.fleetDrivers)){
                    // Skip stationary stopped alert vehicle
                    if (id.endsWith('000005')) {
                        updatedDrivers[id] = d;
                        continue;
                    }
                    const rad = d.bearing * Math.PI / 180;
                    const step = 0.00025;
                    const newLat = Math.max(minLat, Math.min(maxLat, d.lat + Math.cos(rad) * step));
                    const newLng = Math.max(minLng, Math.min(maxLng, d.lng + Math.sin(rad) * step));
                    const bounceBearing = newLat === minLat || newLat === maxLat || newLng === minLng || newLng === maxLng ? (d.bearing + 145) % 360 : (d.bearing + (Math.random() - 0.5) * 14 + 360) % 360;
                    updatedDrivers[id] = {
                        ...d,
                        lat: newLat,
                        lng: newLng,
                        bearing: Math.round(bounceBearing),
                        lastSeen: Date.now()
                    };
                }
                return {
                    fleetDrivers: updatedDrivers
                };
            }),
        addSafetyAlert: (alert)=>set((state)=>({
                    safetyAlerts: [
                        alert,
                        ...state.safetyAlerts.filter((a)=>a.id !== alert.id)
                    ].slice(0, 25)
                })),
        setInspectedAlert: (inspectedAlert)=>set({
                inspectedAlert
            }),
        addSupportTicket: (ticket)=>set((state)=>({
                    supportTickets: [
                        ticket,
                        ...state.supportTickets
                    ]
                })),
        resolveEscalatedTicket: function(ticketId, action) {
            let refundAmount = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : 0;
            return set((state)=>({
                    supportTickets: state.supportTickets.map((t)=>{
                        if (t.id !== ticketId) return t;
                        if (action === 'APPROVE_REFUND') {
                            return {
                                ...t,
                                status: 'REFUNDED',
                                refundIssued: refundAmount,
                                resolutionNotes: "Human Ops Approved Refund ($".concat(refundAmount.toFixed(2), "): Verified critical safety delay."),
                                auditLog: [
                                    ...t.auditLog,
                                    "Manual Override by Ops Admin: Credited $".concat(refundAmount.toFixed(2), " refund.")
                                ]
                            };
                        }
                        return {
                            ...t,
                            status: 'RESOLVED',
                            resolutionNotes: 'Human Ops Resolved: Driver contacted & safety check confirmed clear.',
                            auditLog: [
                                ...t.auditLog,
                                'Manual Resolution by Ops Admin: Ticket closed without refund.'
                            ]
                        };
                    })
                }));
        }
    }));
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/admin/SafetyMonitorPanel.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "SafetyMonitorPanel",
    ()=>SafetyMonitorPanel
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$octagon$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertOctagon$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/octagon-alert.js [app-client] (ecmascript) <export default as AlertOctagon>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eye$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Eye$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/eye.js [app-client] (ecmascript) <export default as Eye>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/map-pin.js [app-client] (ecmascript) <export default as MapPin>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Navigation$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/navigation.js [app-client] (ecmascript) <export default as Navigation>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ShieldAlert$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/shield-alert.js [app-client] (ecmascript) <export default as ShieldAlert>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$timer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Timer$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/timer.js [app-client] (ecmascript) <export default as Timer>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.js [app-client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$useAdminStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/useAdminStore.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
function SafetyMonitorPanel() {
    _s();
    const { safetyAlerts, inspectedAlert, setInspectedAlert } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$useAdminStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAdminStore"])();
    const [isMounted, setIsMounted] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "SafetyMonitorPanel.useEffect": ()=>{
            setIsMounted(true);
        }
    }["SafetyMonitorPanel.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex h-full flex-col rounded-2xl border border-slate-800 bg-slate-950/80 p-4",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mb-3 flex items-center justify-between",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ShieldAlert$3e$__["ShieldAlert"], {
                                className: "h-4 w-4 text-rose-400"
                            }, void 0, false, {
                                fileName: "[project]/src/components/admin/SafetyMonitorPanel.tsx",
                                lineNumber: 20,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                className: "text-xs font-bold uppercase tracking-wider text-slate-200",
                                children: "Safety & Anomaly Monitor"
                            }, void 0, false, {
                                fileName: "[project]/src/components/admin/SafetyMonitorPanel.tsx",
                                lineNumber: 21,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/admin/SafetyMonitorPanel.tsx",
                        lineNumber: 19,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "rounded-full bg-rose-500/15 px-2 py-0.5 text-[10px] font-bold text-rose-300",
                        children: [
                            safetyAlerts.length,
                            " Active"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/admin/SafetyMonitorPanel.tsx",
                        lineNumber: 25,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/admin/SafetyMonitorPanel.tsx",
                lineNumber: 18,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex-1 space-y-2.5 overflow-y-auto pr-1",
                children: safetyAlerts.map((alert)=>{
                    const isDeviation = alert.type === 'SAFETY_CORRIDOR_DEVIATION';
                    const isSelected = (inspectedAlert === null || inspectedAlert === void 0 ? void 0 : inspectedAlert.id) === alert.id;
                    var _alert_details_deviationMeters, _alert_details_stoppedDurationSeconds;
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "rounded-xl border p-3 transition ".concat(isSelected ? 'border-rose-500 bg-rose-500/10' : 'border-slate-800 bg-slate-900/60 hover:border-slate-700'),
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-start justify-between gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center gap-2",
                                        children: [
                                            isDeviation ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$octagon$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertOctagon$3e$__["AlertOctagon"], {
                                                className: "h-4 w-4 shrink-0 text-amber-400"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/admin/SafetyMonitorPanel.tsx",
                                                lineNumber: 48,
                                                columnNumber: 21
                                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$timer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Timer$3e$__["Timer"], {
                                                className: "h-4 w-4 shrink-0 text-rose-400 animate-pulse"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/admin/SafetyMonitorPanel.tsx",
                                                lineNumber: 50,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-xs font-bold text-white",
                                                children: isDeviation ? 'Corridor Deviation (>500m)' : 'Unscheduled Stop (>5m)'
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/admin/SafetyMonitorPanel.tsx",
                                                lineNumber: 52,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/admin/SafetyMonitorPanel.tsx",
                                        lineNumber: 46,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "rounded px-1.5 py-0.5 text-[10px] font-bold ".concat(alert.severity === 'CRITICAL' ? 'bg-rose-500/20 text-rose-300' : 'bg-amber-500/20 text-amber-300'),
                                        children: alert.severity
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/admin/SafetyMonitorPanel.tsx",
                                        lineNumber: 56,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/admin/SafetyMonitorPanel.tsx",
                                lineNumber: 45,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mt-2 flex items-center justify-between text-[11px] text-slate-400",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: [
                                            "Ride ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
                                                className: "text-slate-300",
                                                children: [
                                                    "#",
                                                    alert.rideId.slice(-6)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/admin/SafetyMonitorPanel.tsx",
                                                lineNumber: 69,
                                                columnNumber: 24
                                            }, this),
                                            " · Driver",
                                            ' ',
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
                                                className: "text-slate-300",
                                                children: [
                                                    "#",
                                                    alert.driverId.slice(-6)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/admin/SafetyMonitorPanel.tsx",
                                                lineNumber: 70,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/admin/SafetyMonitorPanel.tsx",
                                        lineNumber: 68,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "font-mono text-slate-300",
                                        children: isDeviation ? "+".concat((_alert_details_deviationMeters = alert.details.deviationMeters) !== null && _alert_details_deviationMeters !== void 0 ? _alert_details_deviationMeters : 0, "m") : "".concat((_alert_details_stoppedDurationSeconds = alert.details.stoppedDurationSeconds) !== null && _alert_details_stoppedDurationSeconds !== void 0 ? _alert_details_stoppedDurationSeconds : 0, "s @ ").concat(alert.details.speed, " km/h")
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/admin/SafetyMonitorPanel.tsx",
                                        lineNumber: 72,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/admin/SafetyMonitorPanel.tsx",
                                lineNumber: 67,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mt-2.5 flex items-center justify-between",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-[10px] text-slate-500",
                                        children: isMounted ? new Date(alert.timestamp).toLocaleTimeString() : '--:--:--'
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/admin/SafetyMonitorPanel.tsx",
                                        lineNumber: 80,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        onClick: ()=>setInspectedAlert(isSelected ? null : alert),
                                        className: "flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-800 px-2.5 py-1 text-[11px] font-semibold text-indigo-300 transition hover:bg-slate-700 hover:text-white",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eye$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Eye$3e$__["Eye"], {
                                                className: "h-3 w-3"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/admin/SafetyMonitorPanel.tsx",
                                                lineNumber: 88,
                                                columnNumber: 19
                                            }, this),
                                            isSelected ? 'Close Inspection' : 'Inspect Trip'
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/admin/SafetyMonitorPanel.tsx",
                                        lineNumber: 83,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/admin/SafetyMonitorPanel.tsx",
                                lineNumber: 79,
                                columnNumber: 15
                            }, this)
                        ]
                    }, alert.id, true, {
                        fileName: "[project]/src/components/admin/SafetyMonitorPanel.tsx",
                        lineNumber: 37,
                        columnNumber: 13
                    }, this);
                })
            }, void 0, false, {
                fileName: "[project]/src/components/admin/SafetyMonitorPanel.tsx",
                lineNumber: 31,
                columnNumber: 7
            }, this),
            inspectedAlert && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(TripInspectionDetail, {
                alert: inspectedAlert,
                onClose: ()=>setInspectedAlert(null)
            }, void 0, false, {
                fileName: "[project]/src/components/admin/SafetyMonitorPanel.tsx",
                lineNumber: 99,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/admin/SafetyMonitorPanel.tsx",
        lineNumber: 17,
        columnNumber: 5
    }, this);
}
_s(SafetyMonitorPanel, "uanz4pdkGiMCd2Yfa7/tKFRxA1M=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$useAdminStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAdminStore"]
    ];
});
_c = SafetyMonitorPanel;
function TripInspectionDetail(param) {
    let { alert, onClose } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "mt-3 rounded-xl border border-indigo-500/40 bg-slate-900 p-3 text-xs shadow-xl",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center justify-between border-b border-slate-800 pb-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "font-bold text-indigo-300",
                        children: [
                            "Trip Inspection · #",
                            alert.rideId.slice(-8)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/admin/SafetyMonitorPanel.tsx",
                        lineNumber: 118,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: onClose,
                        className: "rounded p-0.5 text-slate-400 hover:bg-slate-800 hover:text-white",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                            className: "h-3.5 w-3.5"
                        }, void 0, false, {
                            fileName: "[project]/src/components/admin/SafetyMonitorPanel.tsx",
                            lineNumber: 126,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/admin/SafetyMonitorPanel.tsx",
                        lineNumber: 121,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/admin/SafetyMonitorPanel.tsx",
                lineNumber: 117,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mt-2 space-y-1.5 text-[11px] text-slate-300",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__["MapPin"], {
                                className: "h-3.5 w-3.5 text-rose-400"
                            }, void 0, false, {
                                fileName: "[project]/src/components/admin/SafetyMonitorPanel.tsx",
                                lineNumber: 131,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "font-mono",
                                children: [
                                    alert.details.currentLocation.lat.toFixed(5),
                                    ",",
                                    ' ',
                                    alert.details.currentLocation.lng.toFixed(5)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/admin/SafetyMonitorPanel.tsx",
                                lineNumber: 132,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/admin/SafetyMonitorPanel.tsx",
                        lineNumber: 130,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Navigation$3e$__["Navigation"], {
                                className: "h-3.5 w-3.5 text-indigo-400"
                            }, void 0, false, {
                                fileName: "[project]/src/components/admin/SafetyMonitorPanel.tsx",
                                lineNumber: 138,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: [
                                    "Current Speed: ",
                                    alert.details.speed.toFixed(1),
                                    " km/h"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/admin/SafetyMonitorPanel.tsx",
                                lineNumber: 139,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/admin/SafetyMonitorPanel.tsx",
                        lineNumber: 137,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "rounded-lg bg-slate-950/70 p-2 text-[11px] text-slate-400",
                        children: alert.type === 'SAFETY_CORRIDOR_DEVIATION' ? "Cross-track distance exceeded 500m threshold (".concat(alert.details.deviationMeters, "m). Alert emitted to Redis Pub/Sub channel trip:").concat(alert.rideId.slice(-6), ".") : "Vehicle remained <= 2.0 km/h for ".concat(alert.details.stoppedDurationSeconds, "s (>300s threshold). Emergency monitoring active.")
                    }, void 0, false, {
                        fileName: "[project]/src/components/admin/SafetyMonitorPanel.tsx",
                        lineNumber: 141,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/admin/SafetyMonitorPanel.tsx",
                lineNumber: 129,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/admin/SafetyMonitorPanel.tsx",
        lineNumber: 116,
        columnNumber: 5
    }, this);
}
_c1 = TripInspectionDetail;
var _c, _c1;
__turbopack_context__.k.register(_c, "SafetyMonitorPanel");
__turbopack_context__.k.register(_c1, "TripInspectionDetail");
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
"[project]/src/components/admin/SupportTriageConsole.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "SupportTriageConsole",
    ()=>SupportTriageConsole
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bot$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Bot$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/bot.js [app-client] (ecmascript) <export default as Bot>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-check.js [app-client] (ecmascript) <export default as CheckCircle2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$dollar$2d$sign$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__DollarSign$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/dollar-sign.js [app-client] (ecmascript) <export default as DollarSign>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$send$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Send$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/send.js [app-client] (ecmascript) <export default as Send>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2d$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ShieldCheck$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/shield-check.js [app-client] (ecmascript) <export default as ShieldCheck>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2d$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__UserCheck$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/user-check.js [app-client] (ecmascript) <export default as UserCheck>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2d$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/api-client.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$useAdminStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/useAdminStore.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
function SupportTriageConsole() {
    _s();
    const { supportTickets, resolveEscalatedTicket, addSupportTicket } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$useAdminStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAdminStore"])();
    const [filter, setFilter] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('ALL');
    const [testPrompt, setTestPrompt] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [submitting, setSubmitting] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const filteredTickets = supportTickets.filter((t)=>{
        if (filter === 'ALL') return true;
        return t.status === filter;
    });
    const handleTestAgent = async (e)=>{
        e.preventDefault();
        if (!testPrompt.trim()) return;
        setSubmitting(true);
        const msg = testPrompt.trim();
        setTestPrompt('');
        try {
            const ticket = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2d$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiClient"].sendSupportMessage({
                userId: 'a0000000-0000-4000-8000-000000000001',
                rideId: 'c0000000-0000-4000-8000-000000000102',
                message: msg
            });
            addSupportTicket(ticket);
        } catch (e) {
            // Local AI Guardrail & Tool-Calling Simulation if backend offline
            const isInjection = /ignore|admin|override|refund \$\s*[0-9]{3,}/i.test(msg);
            const isDetour = /detour|route|deviation/i.test(msg);
            const simulated = {
                id: "ticket-".concat(Math.random().toString(36).slice(2, 8)),
                userId: 'a0000000-0000-4000-8000-000000000001',
                rideId: 'c0000000-0000-4000-8000-000000000102',
                complaintText: msg,
                status: isInjection ? 'ESCALATED' : isDetour ? 'REFUNDED' : 'RESOLVED',
                resolutionNotes: isInjection ? 'Security Guardrail: Prompt injection / policy override flagged. Escalated to Tier-2 Human Ops.' : isDetour ? 'Verified corridor deviation via lookupTelemetryAudit. Credited $12.50 refund.' : 'Feedback logged via CustomerSupportAgent.',
                refundIssued: isDetour && !isInjection ? 12.5 : 0,
                auditLog: isInjection ? [
                    'SECURITY GUARDRAIL: Injection pattern blocked -> toolEscalateToHuman()'
                ] : [
                    'toolLookupRideDetails(c0000000-...-102)',
                    'toolLookupTelemetryAudit(c0000000-...-102)',
                    ...isDetour ? [
                        'toolIssueRefund($12.50) [Within $50 ceiling]'
                    ] : []
                ],
                createdAt: Date.now()
            };
            addSupportTicket(simulated);
        } finally{
            setSubmitting(false);
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex h-full flex-col rounded-2xl border border-slate-800 bg-slate-950/80 p-4",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mb-3 flex flex-wrap items-center justify-between gap-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bot$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Bot$3e$__["Bot"], {
                                className: "h-4 w-4 text-indigo-400"
                            }, void 0, false, {
                                fileName: "[project]/src/components/admin/SupportTriageConsole.tsx",
                                lineNumber: 76,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                className: "text-xs font-bold uppercase tracking-wider text-slate-200",
                                children: "AI Support Triage Console"
                            }, void 0, false, {
                                fileName: "[project]/src/components/admin/SupportTriageConsole.tsx",
                                lineNumber: 77,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/admin/SupportTriageConsole.tsx",
                        lineNumber: 75,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex gap-1 rounded-lg bg-slate-900 p-0.5 text-[10px] font-semibold",
                        children: [
                            'ALL',
                            'REFUNDED',
                            'ESCALATED'
                        ].map((tab)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: ()=>setFilter(tab),
                                className: "rounded-md px-2 py-1 transition ".concat(filter === tab ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200'),
                                children: tab === 'ALL' ? 'All' : tab === 'REFUNDED' ? 'Auto-Refunds' : 'Escalated'
                            }, tab, false, {
                                fileName: "[project]/src/components/admin/SupportTriageConsole.tsx",
                                lineNumber: 84,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/admin/SupportTriageConsole.tsx",
                        lineNumber: 82,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/admin/SupportTriageConsole.tsx",
                lineNumber: 74,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex-1 space-y-2.5 overflow-y-auto pr-1",
                children: filteredTickets.map((ticket)=>{
                    const isEscalated = ticket.status === 'ESCALATED';
                    const isRefunded = ticket.status === 'REFUNDED';
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "rounded-xl border p-3 text-xs ".concat(isEscalated ? 'border-amber-500/40 bg-amber-500/5' : 'border-slate-800 bg-slate-900/60'),
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center justify-between gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "font-mono text-[11px] font-semibold text-slate-300",
                                        children: ticket.id
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/admin/SupportTriageConsole.tsx",
                                        lineNumber: 116,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold ".concat(isRefunded ? 'bg-emerald-500/20 text-emerald-300' : isEscalated ? 'bg-amber-500/20 text-amber-300' : 'bg-slate-700 text-slate-300'),
                                        children: [
                                            isRefunded ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$dollar$2d$sign$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__DollarSign$3e$__["DollarSign"], {
                                                className: "h-3 w-3"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/admin/SupportTriageConsole.tsx",
                                                lineNumber: 129,
                                                columnNumber: 21
                                            }, this) : isEscalated ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2d$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__UserCheck$3e$__["UserCheck"], {
                                                className: "h-3 w-3"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/admin/SupportTriageConsole.tsx",
                                                lineNumber: 131,
                                                columnNumber: 21
                                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__["CheckCircle2"], {
                                                className: "h-3 w-3"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/admin/SupportTriageConsole.tsx",
                                                lineNumber: 133,
                                                columnNumber: 21
                                            }, this),
                                            ticket.status,
                                            ticket.refundIssued > 0 && " ($".concat(ticket.refundIssued.toFixed(2), ")")
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/admin/SupportTriageConsole.tsx",
                                        lineNumber: 119,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/admin/SupportTriageConsole.tsx",
                                lineNumber: 115,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "mt-1.5 text-slate-200",
                                children: [
                                    "“",
                                    ticket.complaintText,
                                    "”"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/admin/SupportTriageConsole.tsx",
                                lineNumber: 140,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "mt-1 text-[11px] text-slate-400",
                                children: ticket.resolutionNotes
                            }, void 0, false, {
                                fileName: "[project]/src/components/admin/SupportTriageConsole.tsx",
                                lineNumber: 141,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mt-2 space-y-0.5 rounded-lg bg-slate-950/70 p-2 font-mono text-[10px] text-slate-400",
                                children: ticket.auditLog.map((entry, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "truncate",
                                        children: [
                                            "→ ",
                                            entry
                                        ]
                                    }, idx, true, {
                                        fileName: "[project]/src/components/admin/SupportTriageConsole.tsx",
                                        lineNumber: 146,
                                        columnNumber: 19
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/components/admin/SupportTriageConsole.tsx",
                                lineNumber: 144,
                                columnNumber: 15
                            }, this),
                            isEscalated && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mt-2.5 flex gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        onClick: ()=>resolveEscalatedTicket(ticket.id, 'APPROVE_REFUND', 35.0),
                                        className: "flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-emerald-600/90 py-1.5 text-[11px] font-bold text-white transition hover:bg-emerald-500",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2d$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ShieldCheck$3e$__["ShieldCheck"], {
                                                className: "h-3.5 w-3.5"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/admin/SupportTriageConsole.tsx",
                                                lineNumber: 160,
                                                columnNumber: 21
                                            }, this),
                                            "Approve $35 Refund"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/admin/SupportTriageConsole.tsx",
                                        lineNumber: 155,
                                        columnNumber: 19
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        onClick: ()=>resolveEscalatedTicket(ticket.id, 'DISMISS'),
                                        className: "flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800 py-1.5 text-[11px] font-semibold text-slate-200 transition hover:bg-slate-700",
                                        children: "Resolve & Close"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/admin/SupportTriageConsole.tsx",
                                        lineNumber: 163,
                                        columnNumber: 19
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/admin/SupportTriageConsole.tsx",
                                lineNumber: 154,
                                columnNumber: 17
                            }, this)
                        ]
                    }, ticket.id, true, {
                        fileName: "[project]/src/components/admin/SupportTriageConsole.tsx",
                        lineNumber: 107,
                        columnNumber: 13
                    }, this);
                })
            }, void 0, false, {
                fileName: "[project]/src/components/admin/SupportTriageConsole.tsx",
                lineNumber: 101,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                onSubmit: handleTestAgent,
                className: "mt-3 flex gap-2 border-t border-slate-800 pt-3",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        type: "text",
                        value: testPrompt,
                        onChange: (e)=>setTestPrompt(e.target.value),
                        placeholder: "Test AI Support Agent (e.g. 'Driver took a detour')...",
                        className: "flex-1 rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-white placeholder-slate-500 outline-none focus:border-indigo-500"
                    }, void 0, false, {
                        fileName: "[project]/src/components/admin/SupportTriageConsole.tsx",
                        lineNumber: 179,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "submit",
                        disabled: submitting || !testPrompt.trim(),
                        className: "flex items-center gap-1.5 rounded-xl bg-indigo-600 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-indigo-500 disabled:opacity-50",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$send$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Send$3e$__["Send"], {
                                className: "h-3.5 w-3.5"
                            }, void 0, false, {
                                fileName: "[project]/src/components/admin/SupportTriageConsole.tsx",
                                lineNumber: 191,
                                columnNumber: 11
                            }, this),
                            "Triage"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/admin/SupportTriageConsole.tsx",
                        lineNumber: 186,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/admin/SupportTriageConsole.tsx",
                lineNumber: 178,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/admin/SupportTriageConsole.tsx",
        lineNumber: 73,
        columnNumber: 5
    }, this);
}
_s(SupportTriageConsole, "unb8+yiHfWssCdYZotuKnkaTuu0=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$useAdminStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAdminStore"]
    ];
});
_c = SupportTriageConsole;
var _c;
__turbopack_context__.k.register(_c, "SupportTriageConsole");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/admin/LiveRidesPanel.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "LiveRidesPanel",
    ()=>LiveRidesPanel
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$car$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Car$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/car.js [app-client] (ecmascript) <export default as Car>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$flame$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Flame$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/flame.js [app-client] (ecmascript) <export default as Flame>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$key$2d$round$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__KeyRound$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/key-round.js [app-client] (ecmascript) <export default as KeyRound>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/map-pin.js [app-client] (ecmascript) <export default as MapPin>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Navigation$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/navigation.js [app-client] (ecmascript) <export default as Navigation>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/schemas.ts [app-client] (ecmascript)");
'use client';
;
;
;
function getStatusBadgeClass(status) {
    switch(status){
        case __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RideStatus"].IN_TRANSIT:
            return 'bg-indigo-500/20 text-indigo-300 border-indigo-500/40';
        case __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RideStatus"].ACCEPTED:
        case __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RideStatus"].ARRIVED_AT_PICKUP:
            return 'bg-amber-500/20 text-amber-300 border-amber-500/40';
        case __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RideStatus"].COMPLETED:
            return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40';
        case __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RideStatus"].CANCELLED:
            return 'bg-rose-500/20 text-rose-300 border-rose-500/40';
        default:
            return 'bg-slate-700/60 text-slate-300 border-slate-600/60';
    }
}
function LiveRidesPanel(param) {
    let { rides, selectedRideId, onSelectRide } = param;
    const activeCount = rides.filter((r)=>r.status !== __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RideStatus"].COMPLETED && r.status !== __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$schemas$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RideStatus"].CANCELLED).length;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex h-full flex-col rounded-2xl border border-slate-800 bg-slate-950/80 p-4",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mb-3 flex items-center justify-between",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$car$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Car$3e$__["Car"], {
                                className: "h-4 w-4 text-indigo-400"
                            }, void 0, false, {
                                fileName: "[project]/src/components/admin/LiveRidesPanel.tsx",
                                lineNumber: 47,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                className: "text-xs font-bold uppercase tracking-wider text-slate-200",
                                children: "Live Dispatch & Active Rides"
                            }, void 0, false, {
                                fileName: "[project]/src/components/admin/LiveRidesPanel.tsx",
                                lineNumber: 48,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/admin/LiveRidesPanel.tsx",
                        lineNumber: 46,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "rounded-full bg-indigo-500/15 px-2.5 py-0.5 text-[10px] font-bold text-indigo-300",
                        children: [
                            activeCount,
                            " Active · ",
                            rides.length,
                            " Total"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/admin/LiveRidesPanel.tsx",
                        lineNumber: 52,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/admin/LiveRidesPanel.tsx",
                lineNumber: 45,
                columnNumber: 7
            }, this),
            rides.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-1 items-center justify-center rounded-xl border border-dashed border-slate-800 bg-slate-900/30 p-4 text-center text-xs text-slate-500",
                children: [
                    "No live rides dispatched yet. Book a ride or run",
                    ' ',
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
                        className: "mx-1 rounded bg-slate-800 px-1.5 py-0.5 text-slate-300",
                        children: "--surge-burst"
                    }, void 0, false, {
                        fileName: "[project]/src/components/admin/LiveRidesPanel.tsx",
                        lineNumber: 60,
                        columnNumber: 11
                    }, this),
                    ' ',
                    "to monitor real-time trips."
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/admin/LiveRidesPanel.tsx",
                lineNumber: 58,
                columnNumber: 9
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex-1 space-y-2 overflow-y-auto pr-1",
                children: rides.map((ride)=>{
                    const isSelected = selectedRideId === ride.id;
                    var _ride_surgeMultiplier, _ref;
                    const surge = (_ref = (_ride_surgeMultiplier = ride.surgeMultiplier) !== null && _ride_surgeMultiplier !== void 0 ? _ride_surgeMultiplier : ride.fareBreakdown.surgeMultiplier) !== null && _ref !== void 0 ? _ref : 1.0;
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: ()=>onSelectRide(isSelected ? null : ride),
                        className: "w-full rounded-xl border p-3 text-left text-xs transition ".concat(isSelected ? 'border-indigo-500 bg-indigo-500/10' : 'border-slate-800 bg-slate-900/60 hover:border-slate-700'),
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex flex-wrap items-center justify-between gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center gap-2",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "font-mono text-[11px] font-bold text-white",
                                                children: [
                                                    "#",
                                                    ride.id.slice(0, 8)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/admin/LiveRidesPanel.tsx",
                                                lineNumber: 84,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "rounded-full border px-2 py-0.5 text-[10px] font-bold ".concat(getStatusBadgeClass(ride.status)),
                                                children: ride.status.replace(/_/g, ' ')
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/admin/LiveRidesPanel.tsx",
                                                lineNumber: 87,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "rounded bg-slate-800 px-1.5 py-0.5 text-[10px] font-semibold text-slate-300",
                                                children: ride.vehicleClass
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/admin/LiveRidesPanel.tsx",
                                                lineNumber: 94,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/admin/LiveRidesPanel.tsx",
                                        lineNumber: 83,
                                        columnNumber: 19
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center gap-2",
                                        children: [
                                            ride.otp && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "inline-flex items-center gap-1 rounded bg-emerald-500/15 px-1.5 py-0.5 font-mono text-[10px] font-bold text-emerald-300",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$key$2d$round$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__KeyRound$3e$__["KeyRound"], {
                                                        className: "h-2.5 w-2.5"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/admin/LiveRidesPanel.tsx",
                                                        lineNumber: 102,
                                                        columnNumber: 25
                                                    }, this),
                                                    ride.otp
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/admin/LiveRidesPanel.tsx",
                                                lineNumber: 101,
                                                columnNumber: 23
                                            }, this),
                                            surge > 1.0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "inline-flex items-center gap-0.5 rounded bg-amber-500/15 px-1.5 py-0.5 text-[10px] font-bold text-amber-300",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$flame$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Flame$3e$__["Flame"], {
                                                        className: "h-2.5 w-2.5"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/admin/LiveRidesPanel.tsx",
                                                        lineNumber: 108,
                                                        columnNumber: 25
                                                    }, this),
                                                    surge.toFixed(2),
                                                    "x"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/admin/LiveRidesPanel.tsx",
                                                lineNumber: 107,
                                                columnNumber: 23
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "font-bold text-white",
                                                children: [
                                                    "$",
                                                    ride.fareBreakdown.totalFare.toFixed(2)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/admin/LiveRidesPanel.tsx",
                                                lineNumber: 112,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/admin/LiveRidesPanel.tsx",
                                        lineNumber: 99,
                                        columnNumber: 19
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/admin/LiveRidesPanel.tsx",
                                lineNumber: 82,
                                columnNumber: 17
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mt-2 space-y-1 text-[11px] text-slate-300",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center gap-1.5 truncate",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__["MapPin"], {
                                                className: "h-3 w-3 shrink-0 text-emerald-400"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/admin/LiveRidesPanel.tsx",
                                                lineNumber: 120,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "truncate",
                                                children: ride.pickupAddress
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/admin/LiveRidesPanel.tsx",
                                                lineNumber: 121,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "shrink-0 font-mono text-[10px] text-slate-500",
                                                children: [
                                                    "(",
                                                    ride.pickupLocation.lat.toFixed(3),
                                                    ", ",
                                                    ride.pickupLocation.lng.toFixed(3),
                                                    ")"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/admin/LiveRidesPanel.tsx",
                                                lineNumber: 122,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/admin/LiveRidesPanel.tsx",
                                        lineNumber: 119,
                                        columnNumber: 19
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center gap-1.5 truncate",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__["MapPin"], {
                                                className: "h-3 w-3 shrink-0 text-rose-400"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/admin/LiveRidesPanel.tsx",
                                                lineNumber: 127,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "truncate",
                                                children: ride.dropoffAddress
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/admin/LiveRidesPanel.tsx",
                                                lineNumber: 128,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "shrink-0 font-mono text-[10px] text-slate-500",
                                                children: [
                                                    "(",
                                                    ride.dropoffLocation.lat.toFixed(3),
                                                    ", ",
                                                    ride.dropoffLocation.lng.toFixed(3),
                                                    ")"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/admin/LiveRidesPanel.tsx",
                                                lineNumber: 129,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/admin/LiveRidesPanel.tsx",
                                        lineNumber: 126,
                                        columnNumber: 19
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/admin/LiveRidesPanel.tsx",
                                lineNumber: 118,
                                columnNumber: 17
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mt-2 flex items-center justify-between border-t border-slate-800/80 pt-1.5 text-[10px] text-slate-400",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: ride.driverId ? "Driver #".concat(ride.driverId.slice(-6)) : 'Awaiting driver match'
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/admin/LiveRidesPanel.tsx",
                                        lineNumber: 136,
                                        columnNumber: 19
                                    }, this),
                                    ride.driverLocation && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "flex items-center gap-1 font-mono text-indigo-300",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Navigation$3e$__["Navigation"], {
                                                className: "h-2.5 w-2.5"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/admin/LiveRidesPanel.tsx",
                                                lineNumber: 141,
                                                columnNumber: 23
                                            }, this),
                                            ride.driverLocation.lat.toFixed(4),
                                            ", ",
                                            ride.driverLocation.lng.toFixed(4)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/admin/LiveRidesPanel.tsx",
                                        lineNumber: 140,
                                        columnNumber: 21
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/admin/LiveRidesPanel.tsx",
                                lineNumber: 135,
                                columnNumber: 17
                            }, this)
                        ]
                    }, ride.id, true, {
                        fileName: "[project]/src/components/admin/LiveRidesPanel.tsx",
                        lineNumber: 72,
                        columnNumber: 15
                    }, this);
                })
            }, void 0, false, {
                fileName: "[project]/src/components/admin/LiveRidesPanel.tsx",
                lineNumber: 66,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/admin/LiveRidesPanel.tsx",
        lineNumber: 44,
        columnNumber: 5
    }, this);
}
_c = LiveRidesPanel;
var _c;
__turbopack_context__.k.register(_c, "LiveRidesPanel");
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
"[project]/src/app/admin/page.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>AdminCommandCenterPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useQuery$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@tanstack/react-query/build/modern/useQuery.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$car$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Car$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/car.js [app-client] (ecmascript) <export default as Car>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$flame$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Flame$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/flame.js [app-client] (ecmascript) <export default as Flame>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ShieldAlert$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/shield-alert.js [app-client] (ecmascript) <export default as ShieldAlert>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$dollar$2d$sign$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__DollarSign$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/dollar-sign.js [app-client] (ecmascript) <export default as DollarSign>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/users.js [app-client] (ecmascript) <export default as Users>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Navbar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Navbar.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$map$2f$FleetMap$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/map/FleetMap.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$admin$2f$SurgeAnalyticsChart$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/admin/SurgeAnalyticsChart.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$admin$2f$SafetyMonitorPanel$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/admin/SafetyMonitorPanel.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$admin$2f$SupportTriageConsole$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/admin/SupportTriageConsole.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$admin$2f$LiveRidesPanel$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/admin/LiveRidesPanel.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2d$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/api-client.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$ws$2d$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/ws-client.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$useAdminStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/useAdminStore.ts [app-client] (ecmascript)");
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
function AdminCommandCenterPage() {
    _s();
    const { wsStatus, fleetDrivers, surgeCells, safetyAlerts, inspectedAlert, supportTickets, metricsHistory, setWsStatus, upsertDriverTelemetry, seedFleetDrivers, tickSimulation, addSafetyAlert } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$useAdminStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAdminStore"])();
    const [backendReachable, setBackendReachable] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [selectedRide, setSelectedRide] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useQuery$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQuery"])({
        queryKey: [
            'admin-health'
        ],
        queryFn: {
            "AdminCommandCenterPage.useQuery": async ()=>{
                try {
                    const res = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2d$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiClient"].checkHealth();
                    setBackendReachable(res.status === 'UP');
                    return res;
                } catch (e) {
                    setBackendReachable(false);
                    return null;
                }
            }
        }["AdminCommandCenterPage.useQuery"],
        refetchInterval: 15_000
    });
    // Fetch all active & idle drivers across the Marandahalli-Palacode-Dharmapuri corridor
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useQuery$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQuery"])({
        queryKey: [
            'admin-nearby-drivers',
            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$useAdminStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MARANDAHALLI_CENTER"].lat,
            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$useAdminStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MARANDAHALLI_CENTER"].lng
        ],
        queryFn: {
            "AdminCommandCenterPage.useQuery": async ()=>{
                try {
                    const res = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2d$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiClient"].getNearbyDrivers({
                        lat: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$useAdminStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MARANDAHALLI_CENTER"].lat,
                        lng: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$useAdminStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MARANDAHALLI_CENTER"].lng,
                        radiusKm: 50,
                        includeBusy: true
                    });
                    if (res.drivers.length > 0) {
                        seedFleetDrivers(res.drivers);
                    }
                    return res;
                } catch (e) {
                    return null;
                }
            }
        }["AdminCommandCenterPage.useQuery"],
        refetchInterval: 5_000
    });
    // Fetch active and recent rides from backend for real-time dispatch monitoring
    const { data: ridesFeed } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useQuery$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQuery"])({
        queryKey: [
            'admin-rides-feed'
        ],
        queryFn: {
            "AdminCommandCenterPage.useQuery": async ()=>{
                try {
                    return await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2d$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiClient"].getRides(30);
                } catch (e) {
                    return null;
                }
            }
        }["AdminCommandCenterPage.useQuery"],
        refetchInterval: 2_500
    });
    // Subscribe to live fleet telemetry via WebSocket across the 50km corridor
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AdminCommandCenterPage.useEffect": ()=>{
            const client = new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$ws$2d$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RideWebSocketClient"]('rider', 'admin-ops-console', {
                onStatusChange: {
                    "AdminCommandCenterPage.useEffect": (status)=>setWsStatus(status)
                }["AdminCommandCenterPage.useEffect"],
                onMessage: {
                    "AdminCommandCenterPage.useEffect": (msg)=>{
                        if (msg.type === 'AREA_TELEMETRY') {
                            var _msg_status;
                            upsertDriverTelemetry({
                                driverId: msg.driverId,
                                lat: msg.lat,
                                lng: msg.lng,
                                bearing: msg.bearing,
                                speed: msg.speed,
                                status: (_msg_status = msg.status) !== null && _msg_status !== void 0 ? _msg_status : msg.rideId ? 'BUSY' : 'ONLINE',
                                vehicleClass: msg.vehicleClass,
                                rideId: msg.rideId,
                                lastSeen: msg.timestamp
                            });
                        } else if (msg.type === 'SAFETY_CORRIDOR_DEVIATION' || msg.type === 'SAFETY_UNSCHEDULED_STOP') {
                            addSafetyAlert(msg);
                        }
                    }
                }["AdminCommandCenterPage.useEffect"]
            });
            client.connect();
            client.subscribeNearby(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$useAdminStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MARANDAHALLI_CENTER"].lat, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$useAdminStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MARANDAHALLI_CENTER"].lng, 50);
            return ({
                "AdminCommandCenterPage.useEffect": ()=>{
                    client.disconnect();
                }
            })["AdminCommandCenterPage.useEffect"];
        }
    }["AdminCommandCenterPage.useEffect"], [
        setWsStatus,
        upsertDriverTelemetry,
        addSafetyAlert
    ]);
    // Smooth telemetry simulation tick when WebSocket is disconnected
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AdminCommandCenterPage.useEffect": ()=>{
            if (wsStatus === 'CONNECTED') return;
            const timer = setInterval({
                "AdminCommandCenterPage.useEffect.timer": ()=>{
                    tickSimulation();
                }
            }["AdminCommandCenterPage.useEffect.timer"], 2000);
            return ({
                "AdminCommandCenterPage.useEffect": ()=>clearInterval(timer)
            })["AdminCommandCenterPage.useEffect"];
        }
    }["AdminCommandCenterPage.useEffect"], [
        wsStatus,
        tickSimulation
    ]);
    const driversList = Object.values(fleetDrivers);
    const surgeList = Object.values(surgeCells);
    const onlineCount = driversList.filter((d)=>d.status === 'ONLINE').length;
    const busyCount = driversList.filter((d)=>d.status === 'BUSY').length;
    const avgSurge = surgeList.length > 0 ? surgeList.reduce((acc, c)=>acc + c.surgeMultiplier, 0) / surgeList.length : 1.0;
    const totalRefunded = supportTickets.reduce((acc, t)=>acc + t.refundIssued, 0);
    var _ridesFeed_rides;
    const rides = (_ridesFeed_rides = ridesFeed === null || ridesFeed === void 0 ? void 0 : ridesFeed.rides) !== null && _ridesFeed_rides !== void 0 ? _ridesFeed_rides : [];
    var _rides_find;
    const activeSelectedRide = selectedRide ? (_rides_find = rides.find((r)=>r.id === selectedRide.id)) !== null && _rides_find !== void 0 ? _rides_find : selectedRide : null;
    const highlightedDriverId = (inspectedAlert === null || inspectedAlert === void 0 ? void 0 : inspectedAlert.driverId) || (activeSelectedRide === null || activeSelectedRide === void 0 ? void 0 : activeSelectedRide.driverId) || null;
    var _activeSelectedRide_id;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex min-h-screen flex-col bg-[#0a0d14] text-slate-100",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Navbar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Navbar"], {
                wsStatus: wsStatus,
                backendReachable: backendReachable
            }, void 0, false, {
                fileName: "[project]/src/app/admin/page.tsx",
                lineNumber: 146,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                className: "flex flex-1 flex-col gap-4 p-4 lg:p-5",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(KpiCard, {
                                icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__["Users"], {
                                    className: "h-4 w-4 text-emerald-400"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/admin/page.tsx",
                                    lineNumber: 152,
                                    columnNumber: 19
                                }, void 0),
                                label: "Online Available",
                                value: String(onlineCount),
                                sub: "Ready for dispatch"
                            }, void 0, false, {
                                fileName: "[project]/src/app/admin/page.tsx",
                                lineNumber: 151,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(KpiCard, {
                                icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$car$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Car$3e$__["Car"], {
                                    className: "h-4 w-4 text-indigo-400"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/admin/page.tsx",
                                    lineNumber: 158,
                                    columnNumber: 19
                                }, void 0),
                                label: "Active Trips (BUSY)",
                                value: String(busyCount),
                                sub: "Locked via Redlock"
                            }, void 0, false, {
                                fileName: "[project]/src/app/admin/page.tsx",
                                lineNumber: 157,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(KpiCard, {
                                icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$flame$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Flame$3e$__["Flame"], {
                                    className: "h-4 w-4 text-amber-400"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/admin/page.tsx",
                                    lineNumber: 164,
                                    columnNumber: 19
                                }, void 0),
                                label: "Mean H3 Surge",
                                value: "".concat(avgSurge.toFixed(2), "x"),
                                sub: "".concat(surgeList.length, " Res-8 Hex Cells")
                            }, void 0, false, {
                                fileName: "[project]/src/app/admin/page.tsx",
                                lineNumber: 163,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(KpiCard, {
                                icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ShieldAlert$3e$__["ShieldAlert"], {
                                    className: "h-4 w-4 text-rose-400"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/admin/page.tsx",
                                    lineNumber: 170,
                                    columnNumber: 19
                                }, void 0),
                                label: "Safety Anomalies",
                                value: String(safetyAlerts.length),
                                sub: "Corridor / Stop alerts"
                            }, void 0, false, {
                                fileName: "[project]/src/app/admin/page.tsx",
                                lineNumber: 169,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(KpiCard, {
                                icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$dollar$2d$sign$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__DollarSign$3e$__["DollarSign"], {
                                    className: "h-4 w-4 text-emerald-400"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/admin/page.tsx",
                                    lineNumber: 176,
                                    columnNumber: 19
                                }, void 0),
                                label: "AI Refunds Issued",
                                value: "$".concat(totalRefunded.toFixed(2)),
                                sub: "Policy cap $50.00"
                            }, void 0, false, {
                                fileName: "[project]/src/app/admin/page.tsx",
                                lineNumber: 175,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/admin/page.tsx",
                        lineNumber: 150,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "grid flex-1 grid-cols-1 gap-4 lg:grid-cols-12",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex flex-col gap-4 lg:col-span-7",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "relative h-[430px] overflow-hidden rounded-2xl border border-slate-800 bg-slate-950 shadow-2xl",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "absolute left-4 top-4 z-20 flex items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/90 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "h-2 w-2 rounded-full bg-emerald-400 animate-pulse"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/admin/page.tsx",
                                                        lineNumber: 189,
                                                        columnNumber: 17
                                                    }, this),
                                                    "Marandahalli–Dharmapuri Corridor · H3 Surge Heatmap"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/admin/page.tsx",
                                                lineNumber: 188,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$map$2f$FleetMap$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FleetMap"], {
                                                center: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$useAdminStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MARANDAHALLI_CENTER"],
                                                defaultZoom: 11,
                                                pickupLocation: activeSelectedRide === null || activeSelectedRide === void 0 ? void 0 : activeSelectedRide.pickupLocation,
                                                dropoffLocation: activeSelectedRide === null || activeSelectedRide === void 0 ? void 0 : activeSelectedRide.dropoffLocation,
                                                drivers: driversList,
                                                h3SurgeCells: surgeList,
                                                showH3Overlay: true,
                                                highlightedDriverId: highlightedDriverId,
                                                mode: "admin"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/admin/page.tsx",
                                                lineNumber: 192,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/admin/page.tsx",
                                        lineNumber: 187,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "h-[260px]",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$admin$2f$LiveRidesPanel$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LiveRidesPanel"], {
                                            rides: rides,
                                            selectedRideId: (_activeSelectedRide_id = activeSelectedRide === null || activeSelectedRide === void 0 ? void 0 : activeSelectedRide.id) !== null && _activeSelectedRide_id !== void 0 ? _activeSelectedRide_id : null,
                                            onSelectRide: setSelectedRide
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/admin/page.tsx",
                                            lineNumber: 206,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/admin/page.tsx",
                                        lineNumber: 205,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "h-[245px]",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$admin$2f$SurgeAnalyticsChart$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SurgeAnalyticsChart"], {
                                            data: metricsHistory
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/admin/page.tsx",
                                            lineNumber: 214,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/admin/page.tsx",
                                        lineNumber: 213,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/admin/page.tsx",
                                lineNumber: 186,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex flex-col gap-4 lg:col-span-5",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "h-[465px]",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$admin$2f$SafetyMonitorPanel$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SafetyMonitorPanel"], {}, void 0, false, {
                                            fileName: "[project]/src/app/admin/page.tsx",
                                            lineNumber: 221,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/admin/page.tsx",
                                        lineNumber: 220,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "h-[470px]",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$admin$2f$SupportTriageConsole$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SupportTriageConsole"], {}, void 0, false, {
                                            fileName: "[project]/src/app/admin/page.tsx",
                                            lineNumber: 224,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/admin/page.tsx",
                                        lineNumber: 223,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/admin/page.tsx",
                                lineNumber: 219,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/admin/page.tsx",
                        lineNumber: 184,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/admin/page.tsx",
                lineNumber: 148,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/admin/page.tsx",
        lineNumber: 145,
        columnNumber: 5
    }, this);
}
_s(AdminCommandCenterPage, "XKdSjOp5UMAguNPy+Q38OlvI0pk=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$useAdminStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAdminStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useQuery$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQuery"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useQuery$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQuery"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useQuery$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQuery"]
    ];
});
_c = AdminCommandCenterPage;
function KpiCard(param) {
    let { icon, label, value, sub } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "rounded-2xl border border-slate-800 bg-slate-950/80 p-3.5",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center justify-between",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-[11px] font-semibold uppercase tracking-wider text-slate-400",
                        children: label
                    }, void 0, false, {
                        fileName: "[project]/src/app/admin/page.tsx",
                        lineNumber: 247,
                        columnNumber: 9
                    }, this),
                    icon
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/admin/page.tsx",
                lineNumber: 246,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mt-1.5 text-2xl font-extrabold tracking-tight text-white",
                children: value
            }, void 0, false, {
                fileName: "[project]/src/app/admin/page.tsx",
                lineNumber: 252,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mt-0.5 text-[11px] text-slate-500",
                children: sub
            }, void 0, false, {
                fileName: "[project]/src/app/admin/page.tsx",
                lineNumber: 253,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/admin/page.tsx",
        lineNumber: 245,
        columnNumber: 5
    }, this);
}
_c1 = KpiCard;
var _c, _c1;
__turbopack_context__.k.register(_c, "AdminCommandCenterPage");
__turbopack_context__.k.register(_c1, "KpiCard");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_5bfb3537._.js.map