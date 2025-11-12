module.exports = {

"[project]/components/SearchBar.js (ecmascript, ssr)": (({ r: __turbopack_require__, f: __turbopack_require_context__, i: __turbopack_import__, s: __turbopack_esm__, v: __turbopack_export_value__, n: __turbopack_export_namespace__, c: __turbopack_cache__, l: __turbopack_load__, j: __turbopack_dynamic__, g: global, __dirname, x: __turbopack_external_require__, y: __turbopack_external_import__ }) => (() => {

__turbopack_esm__({
    "default": ()=>SearchBar
});
var __TURBOPACK__external__react$2f$jsx$2d$dev$2d$runtime__ = __turbopack_external_require__("react/jsx-dev-runtime", true);
var __TURBOPACK__external__react__ = __turbopack_external_require__("react", true);
"__TURBOPACK__ecmascript__hoisting__location__";
;
;
function SearchBar({ onSearch }) {
    const [q, setQ] = __TURBOPACK__external__react__["useState"]('');
    const [city, setCity] = __TURBOPACK__external__react__["useState"]('');
    return /*#__PURE__*/ __TURBOPACK__external__react$2f$jsx$2d$dev$2d$runtime__["jsxDEV"]("form", {
        onSubmit: (e)=>{
            e.preventDefault();
            onSearch({
                q,
                city
            });
        },
        className: "flex gap-2",
        children: [
            /*#__PURE__*/ __TURBOPACK__external__react$2f$jsx$2d$dev$2d$runtime__["jsxDEV"]("input", {
                className: "p-2 rounded border",
                placeholder: "Condition or doctor",
                value: q,
                onChange: (e)=>setQ(e.target.value)
            }, void 0, false, {
                fileName: "<[project]/components/SearchBar.js>",
                lineNumber: 7,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ __TURBOPACK__external__react$2f$jsx$2d$dev$2d$runtime__["jsxDEV"]("input", {
                className: "p-2 rounded border",
                placeholder: "City",
                value: city,
                onChange: (e)=>setCity(e.target.value)
            }, void 0, false, {
                fileName: "<[project]/components/SearchBar.js>",
                lineNumber: 8,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ __TURBOPACK__external__react$2f$jsx$2d$dev$2d$runtime__["jsxDEV"]("button", {
                className: "px-4 py-2 bg-blue-600 text-white rounded",
                children: "Search"
            }, void 0, false, {
                fileName: "<[project]/components/SearchBar.js>",
                lineNumber: 9,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "<[project]/components/SearchBar.js>",
        lineNumber: 6,
        columnNumber: 5
    }, this);
}

})()),
"[project]/pages/index.js (ecmascript, ssr)": (({ r: __turbopack_require__, f: __turbopack_require_context__, i: __turbopack_import__, s: __turbopack_esm__, v: __turbopack_export_value__, n: __turbopack_export_namespace__, c: __turbopack_cache__, l: __turbopack_load__, j: __turbopack_dynamic__, g: global, __dirname, x: __turbopack_external_require__, y: __turbopack_external_import__ }) => (() => {

__turbopack_esm__({
    "default": ()=>Home
});
var __TURBOPACK__external__react$2f$jsx$2d$dev$2d$runtime__ = __turbopack_external_require__("react/jsx-dev-runtime", true);
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$SearchBar$2e$js__$28$ecmascript$29$__ = __turbopack_import__("[project]/components/SearchBar.js (ecmascript, ssr)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$router$2e$js__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/next/router.js (ecmascript, ssr)");
"__TURBOPACK__ecmascript__hoisting__location__";
;
;
;
function Home() {
    const router = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$router$2e$js__$28$ecmascript$29$__["useRouter"]();
    return /*#__PURE__*/ __TURBOPACK__external__react$2f$jsx$2d$dev$2d$runtime__["jsxDEV"]("div", {
        className: "max-w-4xl mx-auto p-6",
        children: [
            /*#__PURE__*/ __TURBOPACK__external__react$2f$jsx$2d$dev$2d$runtime__["jsxDEV"]("h1", {
                className: "text-3xl font-bold mb-4",
                children: "Find specialists for special conditions"
            }, void 0, false, {
                fileName: "<[project]/pages/index.js>",
                lineNumber: 7,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ __TURBOPACK__external__react$2f$jsx$2d$dev$2d$runtime__["jsxDEV"](__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$SearchBar$2e$js__$28$ecmascript$29$__["default"], {
                onSearch: (params)=>router.push({
                        pathname: '/search',
                        query: params
                    })
            }, void 0, false, {
                fileName: "<[project]/pages/index.js>",
                lineNumber: 8,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ __TURBOPACK__external__react$2f$jsx$2d$dev$2d$runtime__["jsxDEV"]("div", {
                className: "mt-8 grid grid-cols-2 gap-4",
                children: [
                    /*#__PURE__*/ __TURBOPACK__external__react$2f$jsx$2d$dev$2d$runtime__["jsxDEV"]("div", {
                        className: "p-4 bg-white rounded shadow",
                        children: "How it works: search by condition, view doctors, request appointment."
                    }, void 0, false, {
                        fileName: "<[project]/pages/index.js>",
                        lineNumber: 10,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ __TURBOPACK__external__react$2f$jsx$2d$dev$2d$runtime__["jsxDEV"]("div", {
                        className: "p-4 bg-white rounded shadow",
                        children: "Why verify doctors: trust & safety details."
                    }, void 0, false, {
                        fileName: "<[project]/pages/index.js>",
                        lineNumber: 11,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "<[project]/pages/index.js>",
                lineNumber: 9,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "<[project]/pages/index.js>",
        lineNumber: 6,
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
        lineNumber: 2,
        columnNumber: 64
    }, this);
}

})()),

};

//# sourceMappingURL=_8d2d5b._.js.map