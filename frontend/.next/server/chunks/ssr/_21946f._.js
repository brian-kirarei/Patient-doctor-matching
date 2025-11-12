module.exports = {

"[project]/components/MapPlaceholder.js (ecmascript, ssr)": (({ r: __turbopack_require__, f: __turbopack_require_context__, i: __turbopack_import__, s: __turbopack_esm__, v: __turbopack_export_value__, n: __turbopack_export_namespace__, c: __turbopack_cache__, l: __turbopack_load__, j: __turbopack_dynamic__, g: global, __dirname, x: __turbopack_external_require__, y: __turbopack_external_import__ }) => (() => {

__turbopack_esm__({
    "default": ()=>MapPlaceholder
});
var __TURBOPACK__external__react$2f$jsx$2d$dev$2d$runtime__ = __turbopack_external_require__("react/jsx-dev-runtime", true);
"__TURBOPACK__ecmascript__hoisting__location__";
;
function MapPlaceholder() {
    return /*#__PURE__*/ __TURBOPACK__external__react$2f$jsx$2d$dev$2d$runtime__["jsxDEV"]("div", {
        className: "h-64 bg-gray-200 rounded flex items-center justify-center",
        children: "Map (replace with Mapbox)"
    }, void 0, false, {
        fileName: "<[project]/components/MapPlaceholder.js>",
        lineNumber: 1,
        columnNumber: 50
    }, this);
}

})()),
"[project]/components/DoctorCard.js (ecmascript, ssr)": (({ r: __turbopack_require__, f: __turbopack_require_context__, i: __turbopack_import__, s: __turbopack_esm__, v: __turbopack_export_value__, n: __turbopack_export_namespace__, c: __turbopack_cache__, l: __turbopack_load__, j: __turbopack_dynamic__, g: global, __dirname, x: __turbopack_external_require__, y: __turbopack_external_import__ }) => (() => {

__turbopack_esm__({
    "default": ()=>DoctorCard
});
var __TURBOPACK__external__react$2f$jsx$2d$dev$2d$runtime__ = __turbopack_external_require__("react/jsx-dev-runtime", true);
"__TURBOPACK__ecmascript__hoisting__location__";
;
function DoctorCard({ doctor }) {
    return /*#__PURE__*/ __TURBOPACK__external__react$2f$jsx$2d$dev$2d$runtime__["jsxDEV"]("div", {
        className: "p-4 bg-white rounded shadow",
        children: /*#__PURE__*/ __TURBOPACK__external__react$2f$jsx$2d$dev$2d$runtime__["jsxDEV"]("div", {
            className: "flex items-center gap-4",
            children: [
                /*#__PURE__*/ __TURBOPACK__external__react$2f$jsx$2d$dev$2d$runtime__["jsxDEV"]("img", {
                    src: doctor.profile_url || '/placeholder.png',
                    className: "w-16 h-16 rounded-full"
                }, void 0, false, {
                    fileName: "<[project]/components/DoctorCard.js>",
                    lineNumber: 5,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ __TURBOPACK__external__react$2f$jsx$2d$dev$2d$runtime__["jsxDEV"]("div", {
                    children: [
                        /*#__PURE__*/ __TURBOPACK__external__react$2f$jsx$2d$dev$2d$runtime__["jsxDEV"]("div", {
                            className: "font-semibold",
                            children: [
                                "Dr ",
                                doctor.first_name,
                                " ",
                                doctor.last_name,
                                " ",
                                doctor.verified ? '✅' : ''
                            ]
                        }, void 0, true, {
                            fileName: "<[project]/components/DoctorCard.js>",
                            lineNumber: 7,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ __TURBOPACK__external__react$2f$jsx$2d$dev$2d$runtime__["jsxDEV"]("div", {
                            className: "text-sm text-gray-600",
                            children: (doctor.specialties || []).join(', ')
                        }, void 0, false, {
                            fileName: "<[project]/components/DoctorCard.js>",
                            lineNumber: 8,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ __TURBOPACK__external__react$2f$jsx$2d$dev$2d$runtime__["jsxDEV"]("div", {
                            className: "text-sm text-gray-500",
                            children: [
                                doctor.hospital_name || '',
                                " • ",
                                doctor.hospital_city || ''
                            ]
                        }, void 0, true, {
                            fileName: "<[project]/components/DoctorCard.js>",
                            lineNumber: 9,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "<[project]/components/DoctorCard.js>",
                    lineNumber: 6,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "<[project]/components/DoctorCard.js>",
            lineNumber: 4,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "<[project]/components/DoctorCard.js>",
        lineNumber: 3,
        columnNumber: 5
    }, this);
}

})()),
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
"[project]/pages/search.js (ecmascript, ssr)": (({ r: __turbopack_require__, f: __turbopack_require_context__, i: __turbopack_import__, s: __turbopack_esm__, v: __turbopack_export_value__, n: __turbopack_export_namespace__, c: __turbopack_cache__, l: __turbopack_load__, j: __turbopack_dynamic__, g: global, __dirname, x: __turbopack_external_require__, y: __turbopack_external_import__ }) => (() => {

__turbopack_esm__({
    "default": ()=>Search
});
var __TURBOPACK__external__react$2f$jsx$2d$dev$2d$runtime__ = __turbopack_external_require__("react/jsx-dev-runtime", true);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$router$2e$js__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/next/router.js (ecmascript, ssr)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$swr$2f$core$2f$dist$2f$index$2e$mjs__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/swr/core/dist/index.mjs (ecmascript, ssr)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$SearchBar$2e$js__$28$ecmascript$29$__ = __turbopack_import__("[project]/components/SearchBar.js (ecmascript, ssr)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$DoctorCard$2e$js__$28$ecmascript$29$__ = __turbopack_import__("[project]/components/DoctorCard.js (ecmascript, ssr)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$MapPlaceholder$2e$js__$28$ecmascript$29$__ = __turbopack_import__("[project]/components/MapPlaceholder.js (ecmascript, ssr)");
"__TURBOPACK__ecmascript__hoisting__location__";
;
;
;
;
;
;
const fetcher = (url)=>fetch(url).then((r)=>r.json());
function Search() {
    const router = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$router$2e$js__$28$ecmascript$29$__["useRouter"]();
    const { q = '', city = '' } = router.query;
    const url = `/api/proxy/search?q=${encodeURIComponent(q)}&city=${encodeURIComponent(city)}`;
    const { data, error } = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$swr$2f$core$2f$dist$2f$index$2e$mjs__$28$ecmascript$29$__["default"](url, fetcher);
    return /*#__PURE__*/ __TURBOPACK__external__react$2f$jsx$2d$dev$2d$runtime__["jsxDEV"]("div", {
        className: "max-w-6xl mx-auto p-6 grid grid-cols-3 gap-6",
        children: [
            /*#__PURE__*/ __TURBOPACK__external__react$2f$jsx$2d$dev$2d$runtime__["jsxDEV"]("div", {
                className: "col-span-2",
                children: [
                    /*#__PURE__*/ __TURBOPACK__external__react$2f$jsx$2d$dev$2d$runtime__["jsxDEV"](__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$SearchBar$2e$js__$28$ecmascript$29$__["default"], {
                        onSearch: (p)=>router.push({
                                pathname: '/search',
                                query: p
                            })
                    }, void 0, false, {
                        fileName: "<[project]/pages/search.js>",
                        lineNumber: 18,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ __TURBOPACK__external__react$2f$jsx$2d$dev$2d$runtime__["jsxDEV"]("div", {
                        className: "mt-4 space-y-4",
                        children: [
                            error && /*#__PURE__*/ __TURBOPACK__external__react$2f$jsx$2d$dev$2d$runtime__["jsxDEV"]("div", {
                                className: "text-red-500",
                                children: "Failed to load"
                            }, void 0, false, {
                                fileName: "<[project]/pages/search.js>",
                                lineNumber: 20,
                                columnNumber: 21
                            }, this),
                            !data && /*#__PURE__*/ __TURBOPACK__external__react$2f$jsx$2d$dev$2d$runtime__["jsxDEV"]("div", {
                                children: "Loading..."
                            }, void 0, false, {
                                fileName: "<[project]/pages/search.js>",
                                lineNumber: 21,
                                columnNumber: 21
                            }, this),
                            data?.results?.map((d)=>/*#__PURE__*/ __TURBOPACK__external__react$2f$jsx$2d$dev$2d$runtime__["jsxDEV"](__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$DoctorCard$2e$js__$28$ecmascript$29$__["default"], {
                                    doctor: d
                                }, d.id, false, {
                                    fileName: "<[project]/pages/search.js>",
                                    lineNumber: 22,
                                    columnNumber: 36
                                }, this))
                        ]
                    }, void 0, true, {
                        fileName: "<[project]/pages/search.js>",
                        lineNumber: 19,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "<[project]/pages/search.js>",
                lineNumber: 17,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ __TURBOPACK__external__react$2f$jsx$2d$dev$2d$runtime__["jsxDEV"]("div", {
                className: "col-span-1",
                children: /*#__PURE__*/ __TURBOPACK__external__react$2f$jsx$2d$dev$2d$runtime__["jsxDEV"](__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$MapPlaceholder$2e$js__$28$ecmascript$29$__["default"], {}, void 0, false, {
                    fileName: "<[project]/pages/search.js>",
                    lineNumber: 26,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "<[project]/pages/search.js>",
                lineNumber: 25,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "<[project]/pages/search.js>",
        lineNumber: 16,
        columnNumber: 5
    }, this);
}

})()),
"[project]/pages/_app.js (ecmascript, ssr)": (function({ r: __turbopack_require__, f: __turbopack_require_context__, i: __turbopack_import__, s: __turbopack_esm__, v: __turbopack_export_value__, n: __turbopack_export_namespace__, c: __turbopack_cache__, l: __turbopack_load__, j: __turbopack_dynamic__, g: global, __dirname, x: __turbopack_external_require__, y: __turbopack_external_import__, m: module, e: exports }) { !function() {

const diagnoseRoutes = __turbopack_require__((()=>{
    const e = new Error("Cannot find module './routes/diagnose'");
    e.code = 'MODULE_NOT_FOUND';
    throw e;
})());
app.use('/diagnose', diagnoseRoutes);

}.call(this) }),

};

//# sourceMappingURL=_21946f._.js.map