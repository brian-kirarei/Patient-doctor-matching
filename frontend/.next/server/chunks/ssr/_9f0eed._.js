module.exports = {

"[project]/pages/diagnose.js (ecmascript, ssr)": (({ r: __turbopack_require__, f: __turbopack_require_context__, i: __turbopack_import__, s: __turbopack_esm__, v: __turbopack_export_value__, n: __turbopack_export_namespace__, c: __turbopack_cache__, l: __turbopack_load__, j: __turbopack_dynamic__, g: global, __dirname, x: __turbopack_external_require__, y: __turbopack_external_import__ }) => (() => {

__turbopack_esm__({
    "default": ()=>Diagnose
});
var __TURBOPACK__external__react$2f$jsx$2d$dev$2d$runtime__ = __turbopack_external_require__("react/jsx-dev-runtime", true);
var __TURBOPACK__external__react__ = __turbopack_external_require__("react", true);
"__TURBOPACK__ecmascript__hoisting__location__";
;
;
function Diagnose() {
    const [condition, setCondition] = __TURBOPACK__external__react__["useState"]("");
    const [result, setResult] = __TURBOPACK__external__react__["useState"](null);
    const [loading, setLoading] = __TURBOPACK__external__react__["useState"](false);
    const handleSubmit = async (e)=>{
        e.preventDefault();
        setLoading(true);
        setResult(null);
        try {
            const res = await fetch("http://localhost:5000/api/diagnose", {
                // ✅ matches backend port (5000)
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    condition
                })
            });
            const data = await res.json();
            setResult(data);
        } catch (err) {
            console.error(err);
            setResult({
                error: "Unable to connect to server. Please try again later."
            });
        } finally{
            setLoading(false);
        }
    };
    return /*#__PURE__*/ __TURBOPACK__external__react$2f$jsx$2d$dev$2d$runtime__["jsxDEV"]("div", {
        className: "min-h-screen flex flex-col items-center bg-gray-100 py-10 px-4",
        children: /*#__PURE__*/ __TURBOPACK__external__react$2f$jsx$2d$dev$2d$runtime__["jsxDEV"]("div", {
            className: "w-full max-w-2xl bg-white shadow-md rounded-xl p-8",
            children: [
                /*#__PURE__*/ __TURBOPACK__external__react$2f$jsx$2d$dev$2d$runtime__["jsxDEV"]("h1", {
                    className: "text-3xl font-bold text-blue-700 mb-6 text-center",
                    children: "🧠 AI Diagnosis & Doctor Finder"
                }, void 0, false, {
                    fileName: "<[project]/pages/diagnose.js>",
                    lineNumber: 34,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ __TURBOPACK__external__react$2f$jsx$2d$dev$2d$runtime__["jsxDEV"]("form", {
                    onSubmit: handleSubmit,
                    className: "space-y-4",
                    children: [
                        /*#__PURE__*/ __TURBOPACK__external__react$2f$jsx$2d$dev$2d$runtime__["jsxDEV"]("textarea", {
                            className: "w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500",
                            rows: 5,
                            placeholder: "Describe your symptoms or upload a summary of your health issue...",
                            value: condition,
                            onChange: (e)=>setCondition(e.target.value),
                            required: true
                        }, void 0, false, {
                            fileName: "<[project]/pages/diagnose.js>",
                            lineNumber: 39,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ __TURBOPACK__external__react$2f$jsx$2d$dev$2d$runtime__["jsxDEV"]("button", {
                            type: "submit",
                            disabled: loading,
                            className: "w-full bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 transition",
                            children: loading ? "Analyzing your condition..." : "Find My Doctor"
                        }, void 0, false, {
                            fileName: "<[project]/pages/diagnose.js>",
                            lineNumber: 47,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "<[project]/pages/diagnose.js>",
                    lineNumber: 38,
                    columnNumber: 9
                }, this),
                result && /*#__PURE__*/ __TURBOPACK__external__react$2f$jsx$2d$dev$2d$runtime__["jsxDEV"]("div", {
                    className: "mt-8 bg-gray-50 border rounded-lg p-5",
                    children: result.error ? /*#__PURE__*/ __TURBOPACK__external__react$2f$jsx$2d$dev$2d$runtime__["jsxDEV"]("p", {
                        className: "text-red-500 text-center font-semibold",
                        children: result.error
                    }, void 0, false, {
                        fileName: "<[project]/pages/diagnose.js>",
                        lineNumber: 59,
                        columnNumber: 15
                    }, this) : /*#__PURE__*/ __TURBOPACK__external__react$2f$jsx$2d$dev$2d$runtime__["jsxDEV"](__TURBOPACK__external__react$2f$jsx$2d$dev$2d$runtime__["Fragment"], {
                        children: [
                            /*#__PURE__*/ __TURBOPACK__external__react$2f$jsx$2d$dev$2d$runtime__["jsxDEV"]("h2", {
                                className: "text-xl font-bold text-green-700 mb-2",
                                children: "Diagnosis Result"
                            }, void 0, false, {
                                fileName: "<[project]/pages/diagnose.js>",
                                lineNumber: 62,
                                columnNumber: 17
                            }, this),
                            /*#__PURE__*/ __TURBOPACK__external__react$2f$jsx$2d$dev$2d$runtime__["jsxDEV"]("p", {
                                children: [
                                    /*#__PURE__*/ __TURBOPACK__external__react$2f$jsx$2d$dev$2d$runtime__["jsxDEV"]("strong", {
                                        children: "Possible Condition:"
                                    }, void 0, false, {
                                        fileName: "<[project]/pages/diagnose.js>",
                                        lineNumber: 63,
                                        columnNumber: 20
                                    }, this),
                                    " ",
                                    result.condition
                                ]
                            }, void 0, true, {
                                fileName: "<[project]/pages/diagnose.js>",
                                lineNumber: 63,
                                columnNumber: 17
                            }, this),
                            /*#__PURE__*/ __TURBOPACK__external__react$2f$jsx$2d$dev$2d$runtime__["jsxDEV"]("p", {
                                children: [
                                    /*#__PURE__*/ __TURBOPACK__external__react$2f$jsx$2d$dev$2d$runtime__["jsxDEV"]("strong", {
                                        children: "Recommended Doctor:"
                                    }, void 0, false, {
                                        fileName: "<[project]/pages/diagnose.js>",
                                        lineNumber: 64,
                                        columnNumber: 20
                                    }, this),
                                    " ",
                                    result.doctor
                                ]
                            }, void 0, true, {
                                fileName: "<[project]/pages/diagnose.js>",
                                lineNumber: 64,
                                columnNumber: 17
                            }, this),
                            /*#__PURE__*/ __TURBOPACK__external__react$2f$jsx$2d$dev$2d$runtime__["jsxDEV"]("p", {
                                children: [
                                    /*#__PURE__*/ __TURBOPACK__external__react$2f$jsx$2d$dev$2d$runtime__["jsxDEV"]("strong", {
                                        children: "Hospital Location:"
                                    }, void 0, false, {
                                        fileName: "<[project]/pages/diagnose.js>",
                                        lineNumber: 65,
                                        columnNumber: 20
                                    }, this),
                                    " ",
                                    result.hospital
                                ]
                            }, void 0, true, {
                                fileName: "<[project]/pages/diagnose.js>",
                                lineNumber: 65,
                                columnNumber: 17
                            }, this)
                        ]
                    }, void 0, true)
                }, void 0, false, {
                    fileName: "<[project]/pages/diagnose.js>",
                    lineNumber: 57,
                    columnNumber: 11
                }, this)
            ]
        }, void 0, true, {
            fileName: "<[project]/pages/diagnose.js>",
            lineNumber: 33,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "<[project]/pages/diagnose.js>",
        lineNumber: 32,
        columnNumber: 5
    }, this);
}

})()),
"[project]/pages/_app.js (ecmascript, ssr)": (({ r: __turbopack_require__, f: __turbopack_require_context__, i: __turbopack_import__, s: __turbopack_esm__, v: __turbopack_export_value__, n: __turbopack_export_namespace__, c: __turbopack_cache__, l: __turbopack_load__, j: __turbopack_dynamic__, g: global, __dirname, x: __turbopack_external_require__, y: __turbopack_external_import__ }) => (() => {

__turbopack_esm__({
    "default": ()=>App
});
var __TURBOPACK__external__react$2f$jsx$2d$dev$2d$runtime__ = __turbopack_external_require__("react/jsx-dev-runtime", true);
"__TURBOPACK__ecmascript__hoisting__location__";
;
;
function App({ Component, pageProps }) {
    return /*#__PURE__*/ __TURBOPACK__external__react$2f$jsx$2d$dev$2d$runtime__["jsxDEV"](Component, {
        ...pageProps
    }, void 0, false, {
        fileName: "<[project]/pages/_app.js>",
        lineNumber: 4,
        columnNumber: 10
    }, this);
}

})()),
"[project]/node_modules/next/dist/esm/build/templates/helpers.js (ecmascript, ssr)": (({ r: __turbopack_require__, f: __turbopack_require_context__, i: __turbopack_import__, s: __turbopack_esm__, v: __turbopack_export_value__, n: __turbopack_export_namespace__, c: __turbopack_cache__, l: __turbopack_load__, j: __turbopack_dynamic__, g: global, __dirname, x: __turbopack_external_require__, y: __turbopack_external_import__ }) => (() => {

/**
 * Hoists a name from a module or promised module.
 *
 * @param module the module to hoist the name from
 * @param name the name to hoist
 * @returns the value on the module (or promised module)
 */ __turbopack_esm__({
    "hoist": ()=>hoist
});
function hoist(module, name) {
    // If the name is available in the module, return it.
    if (name in module) {
        return module[name];
    }
    // If a property called `then` exists, assume it's a promise and
    // return a promise that resolves to the name.
    if ("then" in module && typeof module.then === "function") {
        return module.then((mod)=>hoist(mod, name));
    }
    // If we're trying to hoise the default export, and the module is a function,
    // return the module itself.
    if (typeof module === "function" && name === "default") {
        return module;
    }
    // Otherwise, return undefined.
    return undefined;
} //# sourceMappingURL=helpers.js.map

})()),
"[project]/node_modules/next/dist/esm/server/future/route-kind.js (ecmascript, ssr)": (({ r: __turbopack_require__, f: __turbopack_require_context__, i: __turbopack_import__, s: __turbopack_esm__, v: __turbopack_export_value__, n: __turbopack_export_namespace__, c: __turbopack_cache__, l: __turbopack_load__, j: __turbopack_dynamic__, g: global, __dirname, x: __turbopack_external_require__, y: __turbopack_external_import__ }) => (() => {

__turbopack_esm__({
    "RouteKind": ()=>RouteKind
});
var RouteKind;
(function(RouteKind) {
    RouteKind[/**
   * `PAGES` represents all the React pages that are under `pages/`.
   */ "PAGES"] = "PAGES";
    RouteKind[/**
   * `PAGES_API` represents all the API routes under `pages/api/`.
   */ "PAGES_API"] = "PAGES_API";
    RouteKind[/**
   * `APP_PAGE` represents all the React pages that are under `app/` with the
   * filename of `page.{j,t}s{,x}`.
   */ "APP_PAGE"] = "APP_PAGE";
    RouteKind[/**
   * `APP_ROUTE` represents all the API routes and metadata routes that are under `app/` with the
   * filename of `route.{j,t}s{,x}`.
   */ "APP_ROUTE"] = "APP_ROUTE";
})(RouteKind || (RouteKind = {})); //# sourceMappingURL=route-kind.js.map

})()),
"[project]/node_modules/next/dist/esm/server/future/route-modules/pages/module.compiled.js (ecmascript, ssr)": (function({ r: __turbopack_require__, f: __turbopack_require_context__, i: __turbopack_import__, s: __turbopack_esm__, v: __turbopack_export_value__, n: __turbopack_export_namespace__, c: __turbopack_cache__, l: __turbopack_load__, j: __turbopack_dynamic__, g: global, __dirname, x: __turbopack_external_require__, y: __turbopack_external_import__, m: module, e: exports }) { !function() {

if ("TURBOPACK compile-time falsy", 0) {
    "TURBOPACK unreachable";
} else {
    if ("TURBOPACK compile-time truthy", 1) {
        module.exports = __turbopack_external_require__("next/dist/compiled/next-server/pages.runtime.dev.js");
    } else {
        "TURBOPACK unreachable";
    }
} //# sourceMappingURL=module.compiled.js.map

}.call(this) }),
"[project]/node_modules/next/dist/esm/build/templates/pages.js/(INNER_PAGE)/[project]/pages/diagnose.js (ecmascript) (ecmascript, ssr)": (({ r: __turbopack_require__, f: __turbopack_require_context__, i: __turbopack_import__, s: __turbopack_esm__, v: __turbopack_export_value__, n: __turbopack_export_namespace__, c: __turbopack_cache__, l: __turbopack_load__, j: __turbopack_dynamic__, g: global, __dirname, x: __turbopack_external_require__, y: __turbopack_external_import__ }) => (() => {

__turbopack_esm__({
    "config": ()=>config,
    "default": ()=>__TURBOPACK__default__export__,
    "getServerSideProps": ()=>getServerSideProps,
    "getStaticPaths": ()=>getStaticPaths,
    "getStaticProps": ()=>getStaticProps,
    "reportWebVitals": ()=>reportWebVitals,
    "routeModule": ()=>routeModule,
    "unstable_getServerProps": ()=>unstable_getServerProps,
    "unstable_getServerSideProps": ()=>unstable_getServerSideProps,
    "unstable_getStaticParams": ()=>unstable_getStaticParams,
    "unstable_getStaticPaths": ()=>unstable_getStaticPaths,
    "unstable_getStaticProps": ()=>unstable_getStaticProps
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$esm$2f$server$2f$future$2f$route$2d$modules$2f$pages$2f$module$2e$compiled$2e$js__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/next/dist/esm/server/future/route-modules/pages/module.compiled.js (ecmascript, ssr)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$esm$2f$server$2f$future$2f$route$2d$kind$2e$js__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/next/dist/esm/server/future/route-kind.js (ecmascript, ssr)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$esm$2f$build$2f$templates$2f$helpers$2e$js__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/next/dist/esm/build/templates/helpers.js (ecmascript, ssr)");
var __TURBOPACK__external__next$2f$document__ = __turbopack_external_require__("next/document", true);
var __TURBOPACK__imported__module__$5b$project$5d2f$pages$2f$_app$2e$js__$28$ecmascript$29$__ = __turbopack_import__("[project]/pages/_app.js (ecmascript, ssr)");
var __TURBOPACK__imported__module__$5b$project$5d2f$pages$2f$diagnose$2e$js__$28$ecmascript$29$__ = __turbopack_import__("[project]/pages/diagnose.js (ecmascript, ssr)");
"__TURBOPACK__ecmascript__hoisting__location__";
;
;
;
;
;
;
const __TURBOPACK__default__export__ = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$esm$2f$build$2f$templates$2f$helpers$2e$js__$28$ecmascript$29$__["hoist"](__TURBOPACK__imported__module__$5b$project$5d2f$pages$2f$diagnose$2e$js__$28$ecmascript$29$__, "default");
const getStaticProps = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$esm$2f$build$2f$templates$2f$helpers$2e$js__$28$ecmascript$29$__["hoist"](__TURBOPACK__imported__module__$5b$project$5d2f$pages$2f$diagnose$2e$js__$28$ecmascript$29$__, "getStaticProps");
const getStaticPaths = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$esm$2f$build$2f$templates$2f$helpers$2e$js__$28$ecmascript$29$__["hoist"](__TURBOPACK__imported__module__$5b$project$5d2f$pages$2f$diagnose$2e$js__$28$ecmascript$29$__, "getStaticPaths");
const getServerSideProps = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$esm$2f$build$2f$templates$2f$helpers$2e$js__$28$ecmascript$29$__["hoist"](__TURBOPACK__imported__module__$5b$project$5d2f$pages$2f$diagnose$2e$js__$28$ecmascript$29$__, "getServerSideProps");
const config = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$esm$2f$build$2f$templates$2f$helpers$2e$js__$28$ecmascript$29$__["hoist"](__TURBOPACK__imported__module__$5b$project$5d2f$pages$2f$diagnose$2e$js__$28$ecmascript$29$__, "config");
const reportWebVitals = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$esm$2f$build$2f$templates$2f$helpers$2e$js__$28$ecmascript$29$__["hoist"](__TURBOPACK__imported__module__$5b$project$5d2f$pages$2f$diagnose$2e$js__$28$ecmascript$29$__, "reportWebVitals");
const unstable_getStaticProps = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$esm$2f$build$2f$templates$2f$helpers$2e$js__$28$ecmascript$29$__["hoist"](__TURBOPACK__imported__module__$5b$project$5d2f$pages$2f$diagnose$2e$js__$28$ecmascript$29$__, "unstable_getStaticProps");
const unstable_getStaticPaths = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$esm$2f$build$2f$templates$2f$helpers$2e$js__$28$ecmascript$29$__["hoist"](__TURBOPACK__imported__module__$5b$project$5d2f$pages$2f$diagnose$2e$js__$28$ecmascript$29$__, "unstable_getStaticPaths");
const unstable_getStaticParams = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$esm$2f$build$2f$templates$2f$helpers$2e$js__$28$ecmascript$29$__["hoist"](__TURBOPACK__imported__module__$5b$project$5d2f$pages$2f$diagnose$2e$js__$28$ecmascript$29$__, "unstable_getStaticParams");
const unstable_getServerProps = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$esm$2f$build$2f$templates$2f$helpers$2e$js__$28$ecmascript$29$__["hoist"](__TURBOPACK__imported__module__$5b$project$5d2f$pages$2f$diagnose$2e$js__$28$ecmascript$29$__, "unstable_getServerProps");
const unstable_getServerSideProps = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$esm$2f$build$2f$templates$2f$helpers$2e$js__$28$ecmascript$29$__["hoist"](__TURBOPACK__imported__module__$5b$project$5d2f$pages$2f$diagnose$2e$js__$28$ecmascript$29$__, "unstable_getServerSideProps");
const routeModule = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$esm$2f$server$2f$future$2f$route$2d$modules$2f$pages$2f$module$2e$compiled$2e$js__$28$ecmascript$29$__["PagesRouteModule"]({
    definition: {
        kind: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$esm$2f$server$2f$future$2f$route$2d$kind$2e$js__$28$ecmascript$29$__["RouteKind"].PAGES,
        page: "/diagnose",
        pathname: "/diagnose",
        // The following aren't used in production.
        bundlePath: "",
        filename: ""
    },
    components: {
        App: __TURBOPACK__imported__module__$5b$project$5d2f$pages$2f$_app$2e$js__$28$ecmascript$29$__["default"],
        Document: __TURBOPACK__external__next$2f$document__["default"]
    },
    userland: __TURBOPACK__imported__module__$5b$project$5d2f$pages$2f$diagnose$2e$js__$28$ecmascript$29$__
}); //# sourceMappingURL=pages.js.map

})()),

};

//# sourceMappingURL=_9f0eed._.js.map