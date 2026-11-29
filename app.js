const STORAGE_KEY = "freshkeeper_state_v1";
const SVG_NS = "http://www.w3.org/2000/svg";

const ICON_PATHS = {
  home: [
    ["path", { d: "m3 11 9-8 9 8" }],
    ["path", { d: "M5 10v11h14V10M9 21v-7h6v7" }],
  ],
  chef: [
    ["path", { d: "M6 13.5V21h12v-7.5" }],
    [
      "path",
      {
        d: "M6.5 13a4 4 0 0 1 1.2-7.8A4.8 4.8 0 0 1 12 2.5a4.8 4.8 0 0 1 4.3 2.7 4 4 0 0 1 1.2 7.8Z",
      },
    ],
    ["path", { d: "M9 17h6" }],
  ],
  cart: [
    [
      "path",
      {
        d: "M3 4h2l2.2 10.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.7L20 7H6",
      },
    ],
    ["circle", { cx: "10", cy: "20", r: "1" }],
    ["circle", { cx: "18", cy: "20", r: "1" }],
  ],
  settings: [
    ["circle", { cx: "12", cy: "12", r: "3" }],
    [
      "path",
      {
        d: "M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2h-4V21a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1L4.2 17l.1-.1a1.7 1.7 0 0 0 .3-1.9A1.7 1.7 0 0 0 3 14H2.8v-4H3a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9L4.2 7 7 4.2l.1.1A1.7 1.7 0 0 0 9 4.6 1.7 1.7 0 0 0 10 3v-.2h4V3a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2v4H21a1.7 1.7 0 0 0-1.6 1Z",
      },
    ],
  ],
  bell: [
    ["path", { d: "M18 8a6 6 0 0 0-12 0c0 7-3 7-3 7h18s-3 0-3-7" }],
    ["path", { d: "M10 19h4" }],
  ],
  search: [
    ["circle", { cx: "11", cy: "11", r: "7" }],
    ["path", { d: "m20 20-4-4" }],
  ],
  thermometer: [
    ["path", { d: "M10 14.8V5a2 2 0 0 1 4 0v9.8a4 4 0 1 1-4 0Z" }],
    ["path", { d: "M12 8v9" }],
  ],
  leaf: [
    ["path", { d: "M20 4C12 4 5 7 5 14c0 3 2 5 5 5 7 0 10-7 10-15Z" }],
    ["path", { d: "M4 21c3-6 7-9 12-12" }],
  ],
  milk: [
    ["path", { d: "M8 3h8v4l2 3v11H6V10l2-3Z" }],
    ["path", { d: "M8 7h8M6 11h12" }],
  ],
  meat: [
    [
      "path",
      {
        d: "M7.4 20c-4.2-1.8-5.2-6.5-2.7-10.1 2.4-3.5 5.8-1.6 8.1-4.6 1.6-2.1 5.5-1.4 6.8 1.7 1.4 3.3-.6 6.5-3 7.6-2.2 1-2.6 7.6-9.2 5.4Z",
      },
    ],
    ["circle", { cx: "14.5", cy: "9", r: "2" }],
  ],
  bottle: [
    ["path", { d: "M9 2h6v4l2 3v12H7V9l2-3Z" }],
    ["path", { d: "M9 6h6M7 12h10" }],
  ],
  chevron: [["path", { d: "m9 18 6-6-6-6" }]],
  clock: [
    ["circle", { cx: "12", cy: "12", r: "9" }],
    ["path", { d: "M12 7v5l3 2" }],
  ],
  users: [
    ["circle", { cx: "9", cy: "8", r: "3" }],
    ["path", { d: "M3 20c0-4 2-6 6-6s6 2 6 6" }],
    ["path", { d: "M16 5a3 3 0 0 1 0 6M17 14c3 .5 4 2.5 4 6" }],
  ],
  check: [["path", { d: "m5 12 4 4L19 6" }]],
  plus: [["path", { d: "M12 5v14M5 12h14" }]],
  sync: [
    ["path", { d: "M20 7h-5V2" }],
    ["path", { d: "M19 7a8 8 0 1 0 1 8" }],
  ],
  share: [
    ["circle", { cx: "18", cy: "5", r: "2" }],
    ["circle", { cx: "6", cy: "12", r: "2" }],
    ["circle", { cx: "18", cy: "19", r: "2" }],
    ["path", { d: "m8 11 8-5M8 13l8 5" }],
  ],
  download: [
    ["path", { d: "M12 3v12m-5-5 5 5 5-5" }],
    ["path", { d: "M5 21h14" }],
  ],
  wifi: [
    ["path", { d: "M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0" }],
    ["circle", { cx: "12", cy: "20", r: "1" }],
  ],
  fridge: [
    ["rect", { x: "6", y: "2", width: "12", height: "20", rx: "2" }],
    ["path", { d: "M6 10h12M9 6v2M9 13v3" }],
  ],
  sun: [
    ["circle", { cx: "12", cy: "12", r: "4" }],
    [
      "path",
      {
        d: "M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M19 5l-1.5 1.5M6.5 17.5 5 19",
      },
    ],
  ],
  moon: [["path", { d: "M20 15.5A8.5 8.5 0 0 1 8.5 4 8.5 8.5 0 1 0 20 15.5Z" }]],
  arrow: [["path", { d: "M5 12h14m-5-5 5 5-5 5" }]],
};

const CATEGORIES = [
  { name: "Verduras", count: "8 productos", detail: "2 por caducar", icon: "leaf", level: 72, warning: true },
  { name: "Lácteos", count: "5 productos", detail: "Buen abasto", icon: "milk", level: 86 },
  { name: "Carnes", count: "3 productos", detail: "1 por caducar", icon: "meat", level: 42, warning: true },
  { name: "Bebidas", count: "6 productos", detail: "Jugo de naranja bajo", icon: "bottle", level: 28 },
];

const INVENTORY_ITEMS = [
  { id: 101, name: "Espinaca baby", category: "Verduras", qty: "120 g", status: "Caduca en 2 días", urgent: true },
  { id: 102, name: "Pepinos persas", category: "Verduras", qty: "4 piezas", status: "Caduca en 3 días", urgent: true },
  { id: 103, name: "Jitomate saladet", category: "Verduras", qty: "650 g", status: "Fresco (6 días)", urgent: false },
  { id: 104, name: "Yogur griego natural", category: "Lácteos", qty: "1 taza", status: "Caduca en 3 días", urgent: true },
  { id: 105, name: "Leche deslactosada", category: "Lácteos", qty: "1.2 L", status: "Fresca (8 días)", urgent: false },
  { id: 106, name: "Pechuga de pollo", category: "Carnes", qty: "500 g", status: "Caduca en 2 días", urgent: true },
  { id: 107, name: "Carne molida de res", category: "Carnes", qty: "400 g", status: "Congelada", urgent: false },
  { id: 108, name: "Jugo de naranja", category: "Bebidas", qty: "15% restante", status: "Nivel bajo", urgent: true },
  { id: 109, name: "Agua mineral", category: "Bebidas", qty: "5 botellas", status: "Lista para servir", urgent: false },
];

const RECIPES = [
  {
    id: "r1",
    tag: "CENA · SALUDABLE",
    title: "Pasta cremosa con espinacas",
    matchBadge: "8 de 9 ingredientes",
    matchSubtitle: "92% de coincidencia",
    time: "25 min",
    servings: "2 porciones",
    availableText: "Pasta, espinaca, yogur +5",
    missingText: "Queso parmesano",
    tags: ["Con mis ingredientes", "Rápidas"],
    steps: [
      "Hierve agua con sal y cocina la pasta al dente (8–10 min).",
      "Saltea la espinaca baby en un sartén con un toque de aceite y ajo.",
      "Integra el yogur griego a fuego bajo con un poco del agua de cocción y mezcla con la pasta.",
    ],
  },
  {
    id: "r2",
    tag: "COMIDA · LIGERA",
    title: "Bowl fresco de pollo y pepino",
    matchBadge: "7 de 8 ingredientes",
    matchSubtitle: "88% de coincidencia",
    time: "20 min",
    servings: "2 porciones",
    availableText: "Pollo, pepino, jitomate +4",
    missingText: "Semillas de ajonjolí",
    tags: ["Bajas en calorías", "Rápidas", "Con mis ingredientes"],
    steps: [
      "Sazona y dora la pechuga de pollo en trozos medianos.",
      "Corta el pepino y el jitomate en cubos y sírvelos como base.",
      "Corona con el pollo caliente y un aderezo ligero de limón.",
    ],
  },
];

const FILTERS = ["Rápidas", "Bajas en calorías", "Con mis ingredientes"];

const INITIAL_SHOPPING_ITEMS = [
  { id: 1, name: "Jugo de naranja", note: "Queda 15% en el refri", checked: false },
  { id: 2, name: "Espinaca baby", note: "Caduca en 2 días · Reponer", checked: false },
  { id: 3, name: "Leche de avena", note: "Consumo frecuente", checked: true },
  { id: 4, name: "Pan integral", note: "Agregado hoy", checked: false },
  { id: 5, name: "Queso parmesano", note: "Para la pasta con espinacas", checked: false },
];

const INITIAL_ALERTS = [
  { id: "a1", title: "Espinaca baby por caducar", detail: "Quedan 2 días · Úsala en ensalada o pasta", unread: true },
  { id: "a2", title: "Jugo de naranja en nivel bajo", detail: "Solo queda 15% · Ya figura en lista de compras", unread: true },
  { id: "a3", title: "Yogur griego por caducar", detail: "Quedan 3 días · Ideal para desayuno o aderezo", unread: true },
];

const NAV_ITEMS = [
  { id: "home", label: "Inicio", icon: "home" },
  { id: "recipes", label: "Recetas", icon: "chef" },
  { id: "shopping", label: "Compras", icon: "cart" },
  { id: "settings", label: "Ajustes", icon: "settings" },
];

const SCREEN_HEADERS = {
  home: { title: "Buenos días, René", subtitle: "DOMINGO, 29 DE NOVIEMBRE" },
  recipes: { title: "Asistente de recetas", subtitle: "COCINA INTELIGENTE" },
  shopping: { title: "Lista de compras", subtitle: "PENDIENTES DEL HOGAR" },
  settings: { title: "Ajustes y control", subtitle: "TU FRESHKEEPER" },
};

function loadState() {
  const defaults = {
    screen: "home",
    dark: false,
    activeFilter: "Con mis ingredientes",
    searchQuery: "",
    recipeIndex: 0,
    stepIndex: 0,
    showSteps: false,
    savedRecipeIds: [],
    selectedCategory: null,
    showNotifications: false,
    showAddItemModal: false,
    newItemName: "",
    newItemNote: "",
    activeItemMenuId: null,
    shoppingItems: INITIAL_SHOPPING_ITEMS.map((item) => ({ ...item })),
    alerts: INITIAL_ALERTS.map((item) => ({ ...item })),
    synced: false,
    fridgeTemp: 3,
    freezerTemp: -18,
    notificationPrefs: { door: true, expiry: true, filter: false },
  };

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw);
    return {
      ...defaults,
      ...parsed,
      notificationPrefs: { ...defaults.notificationPrefs, ...(parsed.notificationPrefs || {}) },
    };
  } catch {
    return defaults;
  }
}

const state = loadState();
let toastTimer = null;
let toastMessage = "";

function persistState() {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        dark: state.dark,
        savedRecipeIds: state.savedRecipeIds,
        shoppingItems: state.shoppingItems,
        alerts: state.alerts,
        synced: state.synced,
        fridgeTemp: state.fridgeTemp,
        freezerTemp: state.freezerTemp,
        notificationPrefs: state.notificationPrefs,
      })
    );
  } catch {
    // Ignorar errores de cuota o modo privado restringido
  }
}

function showToast(msg) {
  toastMessage = msg;
  if (toastTimer) clearTimeout(toastTimer);
  render();
  toastTimer = setTimeout(() => {
    toastMessage = "";
    render();
  }, 2400);
}

function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) {
    if (value === undefined || value === null || value === false) continue;
    if (key === "className") {
      node.className = value;
    } else if (key === "style" && typeof value === "object") {
      Object.assign(node.style, value);
    } else if (key.startsWith("on") && typeof value === "function") {
      node.addEventListener(key.slice(2).toLowerCase(), value);
    } else {
      node.setAttribute(key, String(value));
    }
  }
  const list = Array.isArray(children) ? children : [children];
  for (const child of list) {
    if (child === null || child === undefined || child === false) continue;
    node.appendChild(typeof child === "string" || typeof child === "number" ? document.createTextNode(String(child)) : child);
  }
  return node;
}

function createIcon(name, size = 20) {
  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("width", String(size));
  svg.setAttribute("height", String(size));
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "1.8");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");

  for (const [shape, shapeAttrs] of ICON_PATHS[name] || []) {
    const child = document.createElementNS(SVG_NS, shape);
    for (const [attr, val] of Object.entries(shapeAttrs)) {
      child.setAttribute(attr, String(val));
    }
    svg.appendChild(child);
  }
  return svg;
}

function createButton({ children, className = "", onClick, ariaLabel, role, ariaChecked }) {
  return el(
    "button",
    {
      type: "button",
      className: `button ${className}`.trim(),
      onClick,
      "aria-label": ariaLabel,
      role,
      "aria-checked": ariaChecked,
    },
    children
  );
}

function renderHeader() {
  const { title, subtitle } = SCREEN_HEADERS[state.screen];
  const unreadCount = state.alerts.filter((a) => a.unread).length;
  const pendingCount = state.shoppingItems.filter((i) => !i.checked).length;
  const dynamicSubtitle =
    state.screen === "shopping" ? `${pendingCount} PRODUCTOS POR COMPRAR` : subtitle;

  return el("header", { className: "topbar" }, [
    el("div", {}, [
      el("div", { className: "eyebrow" }, dynamicSubtitle),
      el("h1", {}, title),
    ]),
    el("div", { className: "header-actions" }, [
      createButton({
        className: "icon-button theme-button",
        onClick: () => {
          state.dark = !state.dark;
          persistState();
          render();
        },
        ariaLabel: `Cambiar a modo ${state.dark ? "claro" : "oscuro"}`,
        children: createIcon(state.dark ? "sun" : "moon"),
      }),
      createButton({
        className: "icon-button notification-button",
        ariaLabel: "Ver notificaciones",
        onClick: () => {
          state.showNotifications = true;
          render();
        },
        children: [
          createIcon("bell"),
          unreadCount > 0 ? el("span", { className: "notification-dot" }) : null,
        ],
      }),
      el("div", { className: "avatar", "aria-label": "Perfil de René" }, "RC"),
    ]),
  ]);
}

function renderHomeScreen() {
  const unreadCount = state.alerts.filter((a) => a.unread).length;
  const filteredInventory = state.selectedCategory
    ? INVENTORY_ITEMS.filter(
        (item) => state.selectedCategory === "ALL" || item.category === state.selectedCategory
      )
    : [];

  return el("div", { className: "screen-content" }, [
    el("section", { className: "temperature-card", "aria-label": "Temperaturas del refrigerador" }, [
      el("div", { className: "temp-visual" }, createIcon("thermometer", 30)),
      el("div", { className: "temp-main" }, [
        el("span", { className: "label" }, "Refrigerador"),
        el("strong", {}, `${state.fridgeTemp}°C`),
        el("span", { className: "status-good" }, "Óptima"),
      ]),
      el("div", { className: "temp-divider" }),
      el("div", { className: "temp-main" }, [
        el("span", { className: "label" }, "Congelador"),
        el("strong", {}, `${state.freezerTemp}°C`),
        el("span", { className: "status-good" }, "Óptima"),
      ]),
      createButton({
        className: "circle-arrow",
        ariaLabel: "Ver controles de temperatura",
        onClick: () => {
          state.screen = "settings";
          render();
        },
        children: createIcon("chevron"),
      }),
    ]),

    el("section", { className: "alert-card" }, [
      el("div", { className: "alert-icon" }, createIcon("bell")),
      el("div", { className: "grow" }, [
        el(
          "strong",
          {},
          unreadCount > 0
            ? `${unreadCount} productos requieren tu atención`
            : "Todo revisado por hoy"
        ),
        el(
          "p",
          {},
          unreadCount > 0
            ? "Aprovéchalos pronto para evitar desperdicio."
            : "No tienes alertas pendientes en tu refrigerador."
        ),
      ]),
      createButton({
        className: "text-button",
        onClick: () => {
          state.showNotifications = true;
          render();
        },
        children: "Revisar",
      }),
    ]),

    el("div", { className: "section-heading" }, [
      el("div", {}, [
        el("h2", {}, "Tu inventario"),
        el("p", {}, "22 productos · Actualizado hace un momento"),
      ]),
      createButton({
        className: "text-button",
        onClick: () => {
          state.selectedCategory = state.selectedCategory === "ALL" ? null : "ALL";
          render();
        },
        children: state.selectedCategory === "ALL" ? "Ocultar" : "Ver todo",
      }),
    ]),

    el(
      "div",
      { className: "category-grid" },
      CATEGORIES.map((category) => {
        const isSelected = state.selectedCategory === category.name;
        return el(
          "button",
          {
            type: "button",
            className: "category-card",
            style: isSelected ? { borderColor: "var(--mint-strong)" } : undefined,
            onClick: () => {
              state.selectedCategory = isSelected ? null : category.name;
              render();
            },
          },
          [
            el("div", { className: "category-top" }, [
              el("span", { className: "category-icon" }, createIcon(category.icon, 22)),
              createIcon("chevron", 18),
            ]),
            el("h3", {}, category.name),
            el("p", {}, category.count),
            el("div", { className: "stock-track", "aria-label": `${category.level}% abastecido` }, [
              el("span", { style: { width: `${category.level}%` } }),
            ]),
            el("span", { className: category.warning ? "warning-text" : "" }, category.detail),
          ]
        );
      })
    ),

    filteredInventory.length > 0
      ? el("div", { className: "inventory-drawer" }, [
          el("div", { className: "section-heading", style: { margin: 0 } }, [
            el(
              "h3",
              {},
              state.selectedCategory === "ALL"
                ? "Detalle del inventario"
                : `Detalle: ${state.selectedCategory}`
            ),
            createButton({
              className: "text-button",
              onClick: () => {
                state.selectedCategory = null;
                render();
              },
              children: "Cerrar",
            }),
          ]),
          ...filteredInventory.map((item) =>
            el("div", { className: "inventory-row" }, [
              el("div", {}, [
                el("strong", {}, item.name),
                el("p", {}, `${item.category} · ${item.qty}`),
              ]),
              el(
                "span",
                { className: item.urgent ? "warning-pill" : "connected-pill" },
                item.status
              ),
            ])
          ),
        ])
      : null,

    el("div", { className: "section-heading compact" }, [
      el("div", {}, [
        el("h2", {}, "Por caducar pronto"),
        el("p", {}, "Inclúyelos en tu próxima comida"),
      ]),
    ]),

    el("div", { className: "expiry-list" }, [
      el("div", { className: "expiry-item" }, [
        el("div", { className: "food-thumb spinach" }, createIcon("leaf", 24)),
        el("div", { className: "grow" }, [
          el("strong", {}, "Espinaca baby"),
          el("p", {}, "Verduras · 120 g restantes"),
        ]),
        el("span", { className: "warning-pill" }, "2 días"),
      ]),
      el("div", { className: "expiry-item" }, [
        el("div", { className: "food-thumb yogurt" }, createIcon("milk", 24)),
        el("div", { className: "grow" }, [
          el("strong", {}, "Yogur griego"),
          el("p", {}, "Lácteos · 1 taza restante"),
        ]),
        el("span", { className: "warning-pill" }, "3 días"),
      ]),
    ]),
  ]);
}

function renderRecipesScreen() {
  const query = state.searchQuery.trim().toLowerCase();
  const matchingRecipes = RECIPES.filter((recipe) => {
    const matchesFilter = !state.activeFilter || recipe.tags.includes(state.activeFilter);
    const matchesSearch =
      !query ||
      recipe.title.toLowerCase().includes(query) ||
      recipe.availableText.toLowerCase().includes(query) ||
      recipe.missingText.toLowerCase().includes(query);
    return matchesFilter && matchesSearch;
  });

  const activeRecipe =
    matchingRecipes[state.recipeIndex % Math.max(matchingRecipes.length, 1)] || RECIPES[0];
  const isSaved = state.savedRecipeIds.includes(activeRecipe.id);

  const searchInput = el("input", {
    "aria-label": "Buscar recetas o ingredientes",
    placeholder: "Buscar recetas o ingredientes (ej. espinaca, pollo)",
    value: state.searchQuery,
    onInput: (event) => {
      state.searchQuery = event.target.value;
      state.stepIndex = 0;
      render();
    },
  });

  return el("div", { className: "screen-content" }, [
    el("div", { className: "search-box" }, [createIcon("search"), searchInput]),
    el(
      "div",
      { className: "filter-row" },
      FILTERS.map((filter) =>
        createButton({
          className: `filter-chip ${state.activeFilter === filter ? "active" : ""}`,
          onClick: () => {
            state.activeFilter = state.activeFilter === filter ? "" : filter;
            state.recipeIndex = 0;
            state.stepIndex = 0;
            render();
          },
          children: filter,
        })
      )
    ),
    el("section", { className: "recipe-hero" }, [
      el("div", { className: "hero-copy" }, [
        el("span", { className: "eyebrow mint" }, "COINCIDENCIA INTELIGENTE"),
        el("h2", {}, "¿Qué puedo cocinar hoy?"),
        el(
          "p",
          {},
          `FreshKeeper encontró ${matchingRecipes.length} opciones ideales con lo que tienes en el refri.`
        ),
        createButton({
          className: "primary-button",
          onClick: () => {
            state.recipeIndex = (state.recipeIndex + 1) % RECIPES.length;
            state.activeFilter = "";
            state.searchQuery = "";
            state.stepIndex = 0;
            render();
          },
          children: ["Ver siguiente sugerencia ", createIcon("arrow", 18)],
        }),
      ]),
      el("div", { className: "plate", "aria-hidden": "true" }, [
        el("div", { className: "plate-food" }, createIcon("leaf", 40)),
      ]),
    ]),
    el("div", { className: "section-heading compact" }, [
      el("div", {}, [
        el("h2", {}, "Mejor opción para ti"),
        el("p", {}, activeRecipe.matchSubtitle),
      ]),
      createButton({
        className: "text-button",
        onClick: () => {
          state.recipeIndex = (state.recipeIndex + 1) % RECIPES.length;
          state.stepIndex = 0;
          render();
        },
        children: "Cambiar receta",
      }),
    ]),
    el("article", { className: "recipe-card" }, [
      el("div", { className: "recipe-visual" }, [
        el("div", { className: "recipe-bowl" }, [createIcon("leaf", 36), el("span")]),
        el("span", { className: "match-badge" }, activeRecipe.matchBadge),
      ]),
      el("div", { className: "recipe-copy" }, [
        el("div", { className: "recipe-title" }, [
          el("div", {}, [
            el("span", { className: "eyebrow" }, activeRecipe.tag),
            el("h3", {}, activeRecipe.title),
          ]),
          createButton({
            className: `icon-button ${isSaved ? "saved-badge" : ""}`,
            ariaLabel: isSaved ? "Quitar receta guardada" : "Guardar receta",
            onClick: () => {
              if (isSaved) {
                state.savedRecipeIds = state.savedRecipeIds.filter((id) => id !== activeRecipe.id);
                showToast("Receta eliminada de guardadas");
              } else {
                state.savedRecipeIds.push(activeRecipe.id);
                showToast("Receta guardada en tus favoritos");
              }
              persistState();
              render();
            },
            children: createIcon(isSaved ? "check" : "plus"),
          }),
        ]),
        el("div", { className: "recipe-meta" }, [
          el("span", {}, [createIcon("clock", 17), ` ${activeRecipe.time}`]),
          el("span", {}, [createIcon("users", 17), ` ${activeRecipe.servings}`]),
        ]),
        el("div", { className: "ingredient-summary" }, [
          el("div", {}, [
            el("span", { className: "summary-icon available" }, createIcon("check", 16)),
            el("p", {}, [el("strong", {}, "Disponibles"), el("br"), activeRecipe.availableText]),
          ]),
          el("div", {}, [
            el("span", { className: "summary-icon missing" }, createIcon("plus", 16)),
            el("p", {}, [el("strong", {}, "Faltante"), el("br"), activeRecipe.missingText]),
          ]),
        ]),
        state.showSteps
          ? el("div", { className: "step-box" }, [
              el(
                "strong",
                {},
                `Paso ${state.stepIndex + 1} de ${activeRecipe.steps.length}`
              ),
              el("p", {}, activeRecipe.steps[state.stepIndex]),
              el("div", { className: "step-controls" }, [
                createButton({
                  className: "secondary-button",
                  onClick: () => {
                    state.stepIndex = Math.max(0, state.stepIndex - 1);
                    render();
                  },
                  children: "Anterior",
                }),
                createButton({
                  className: "secondary-button",
                  onClick: () => {
                    if (state.stepIndex < activeRecipe.steps.length - 1) {
                      state.stepIndex += 1;
                    } else {
                      state.showSteps = false;
                      state.stepIndex = 0;
                      showToast("¡Receta completada!");
                    }
                    render();
                  },
                  children:
                    state.stepIndex < activeRecipe.steps.length - 1 ? "Siguiente paso" : "Finalizar",
                }),
              ]),
            ])
          : null,
        createButton({
          className: "secondary-button full",
          onClick: () => {
            state.showSteps = !state.showSteps;
            render();
          },
          children: [
            state.showSteps ? "Ocultar receta paso a paso" : "Ver receta paso a paso",
            " ",
            createIcon("arrow", 18),
          ],
        }),
      ]),
    ]),
  ]);
}

function renderShoppingItem(item) {
  const isMenuOpen = state.activeItemMenuId === item.id;
  return el("div", { className: `shopping-item ${item.checked ? "checked" : ""}` }, [
    el(
      "button",
      {
        type: "button",
        className: "check-box",
        "aria-label": `${item.checked ? "Desmarcar" : "Marcar"} ${item.name}`,
        onClick: () => {
          item.checked = !item.checked;
          persistState();
          render();
        },
      },
      item.checked ? createIcon("check", 16) : null
    ),
    el("div", { className: "grow" }, [
      el("strong", {}, item.name),
      el("p", {}, item.note),
    ]),
    isMenuOpen
      ? createButton({
          className: "text-button",
          ariaLabel: `Eliminar ${item.name}`,
          onClick: () => {
            state.shoppingItems = state.shoppingItems.filter((i) => i.id !== item.id);
            state.activeItemMenuId = null;
            persistState();
            showToast(`"${item.name}" eliminado`);
          },
          children: "Eliminar",
        })
      : createButton({
          className: "more-button",
          ariaLabel: `Opciones de ${item.name}`,
          onClick: () => {
            state.activeItemMenuId = item.id;
            render();
          },
          children: "•••",
        }),
  ]);
}

function formatShoppingText() {
  return state.shoppingItems
    .map((i) => `${i.checked ? "[x]" : "[ ]"} ${i.name} (${i.note})`)
    .join("\n");
}

function renderShoppingScreen() {
  const autoItems = state.shoppingItems.slice(0, 3);
  const manualItems = state.shoppingItems.slice(3);

  return el("div", { className: "screen-content" }, [
    el("section", { className: "sync-card" }, [
      el("div", { className: "sync-icon" }, createIcon(state.synced ? "check" : "fridge", 26)),
      el("div", { className: "grow" }, [
        el("span", { className: "eyebrow" }, state.synced ? "SINCRONIZADO" : "PANTALLA DE COCINA"),
        el(
          "h2",
          {},
          state.synced ? "Lista enviada al refrigerador" : "Enviar a tu refrigerador"
        ),
        el(
          "p",
          {},
          state.synced ? "Actualizada hace un momento" : "Mantén tu pantalla de 18″ al día."
        ),
      ]),
      createButton({
        className: "primary-button",
        onClick: () => {
          state.synced = !state.synced;
          persistState();
          showToast(
            state.synced
              ? "Lista sincronizada con FreshKeeper Hub"
              : "Sincronización pausada"
          );
        },
        children: [
          state.synced ? "Sincronizado" : "Sincronizar",
          " ",
          createIcon(state.synced ? "check" : "sync", 18),
        ],
      }),
    ]),
    el("div", { className: "list-section" }, [
      el("div", { className: "section-heading compact" }, [
        el("div", {}, [
          el("span", { className: "eyebrow" }, "LISTA INTELIGENTE"),
          el("h2", {}, "Generados automáticamente"),
          el("p", {}, "Por agotarse o próximos a caducar"),
        ]),
        el("span", { className: "count-badge" }, String(autoItems.length)),
      ]),
      el("div", { className: "shopping-list" }, autoItems.map(renderShoppingItem)),
    ]),
    el("div", { className: "list-section" }, [
      el("div", { className: "section-heading compact" }, [
        el("div", {}, [
          el("span", { className: "eyebrow" }, "TUS PRODUCTOS"),
          el("h2", {}, "Agregados manualmente"),
        ]),
        createButton({
          className: "add-button",
          onClick: () => {
            state.showAddItemModal = true;
            state.newItemName = "";
            state.newItemNote = "";
            render();
          },
          children: [createIcon("plus", 17), " Agregar"],
        }),
      ]),
      el(
        "div",
        { className: "shopping-list" },
        manualItems.length > 0
          ? manualItems.map(renderShoppingItem)
          : [el("div", { className: "shopping-item" }, [el("p", {}, "No hay productos manuales.")])]
      ),
    ]),
    el("section", { className: "share-card" }, [
      el("div", {}, [
        el("h3", {}, "Lleva tu lista a todos lados"),
        el("p", {}, "Copia el texto o descarga un archivo."),
      ]),
      el("div", { className: "share-actions" }, [
        createButton({
          className: "secondary-button",
          onClick: async () => {
            const text = formatShoppingText();
            try {
              await navigator.clipboard.writeText(text);
            } catch {
              // Fallback silencioso si no hay permiso de portapapeles
            }
            showToast("Lista copiada al portapapeles");
          },
          children: [createIcon("share", 18), " Compartir"],
        }),
        createButton({
          className: "secondary-button",
          onClick: () => {
            const blob = new Blob([formatShoppingText()], { type: "text/plain;charset=utf-8" });
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = "lista-compras-freshkeeper.txt";
            a.click();
            URL.revokeObjectURL(url);
            showToast("Archivo descargado");
          },
          children: [createIcon("download", 18), " Exportar"],
        }),
      ]),
    ]),
  ]);
}

function renderToggle(on, label, onToggle) {
  return createButton({
    role: "switch",
    ariaChecked: on,
    ariaLabel: label,
    className: `toggle ${on ? "on" : ""}`,
    onClick: () => onToggle(!on),
    children: el("span"),
  });
}

function renderSettingsScreen() {
  const fridgeOutput = el("output", {}, `${state.fridgeTemp}°C`);
  const freezerOutput = el("output", {}, `${state.freezerTemp}°C`);

  const alertRows = [
    {
      key: "door",
      title: "Alerta de puerta abierta",
      note: "Avisar si la puerta queda abierta por 2 minutos",
      icon: "bell",
    },
    {
      key: "expiry",
      title: "Avisos de caducidad",
      note: "Notificar 3 días antes de que caduque un alimento",
      icon: "clock",
    },
    {
      key: "filter",
      title: "Recordatorio de filtro de agua",
      note: "Avisar cuando toque reemplazar el filtro",
      icon: "sync",
    },
  ];

  return el("div", { className: "screen-content" }, [
    el("section", { className: "device-card" }, [
      el("div", { className: "device-illustration" }, createIcon("fridge", 44)),
      el("div", { className: "grow" }, [
        el("span", { className: "status-line" }, [el("i"), " EN LÍNEA"]),
        el("h2", {}, "FreshKeeper Hub"),
        el("p", {}, "Refrigerador de cocina · Sincronizado ahora"),
      ]),
      createButton({
        className: "icon-button",
        ariaLabel: "Ver detalles del dispositivo",
        onClick: () => showToast("Firmware v2.4.1 · Sin actualizaciones pendientes"),
        children: createIcon("chevron"),
      }),
    ]),
    el("div", { className: "section-heading compact" }, [
      el("div", {}, [
        el("h2", {}, "Control de temperatura"),
        el("p", {}, "Los cambios se envían al instante a tu equipo"),
      ]),
    ]),
    el("section", { className: "control-card" }, [
      el("div", { className: "slider-block" }, [
        el("div", { className: "slider-heading" }, [
          el("div", { className: "control-icon" }, createIcon("thermometer")),
          el("div", { className: "grow" }, [
            el("strong", {}, "Refrigerador"),
            el("p", {}, "Recomendado: 3°C"),
          ]),
          fridgeOutput,
        ]),
        el("input", {
          className: "range",
          "aria-label": "Temperatura del refrigerador",
          type: "range",
          min: "1",
          max: "7",
          value: state.fridgeTemp,
          onInput: (event) => {
            state.fridgeTemp = Number(event.target.value);
            fridgeOutput.textContent = `${state.fridgeTemp}°C`;
            persistState();
          },
        }),
        el("div", { className: "range-labels" }, [el("span", {}, "1°C"), el("span", {}, "7°C")]),
      ]),
      el("div", { className: "slider-block" }, [
        el("div", { className: "slider-heading" }, [
          el("div", { className: "control-icon freezer" }, createIcon("thermometer")),
          el("div", { className: "grow" }, [
            el("strong", {}, "Congelador"),
            el("p", {}, "Recomendado: −18°C"),
          ]),
          freezerOutput,
        ]),
        el("input", {
          className: "range",
          "aria-label": "Temperatura del congelador",
          type: "range",
          min: "-24",
          max: "-14",
          value: state.freezerTemp,
          onInput: (event) => {
            state.freezerTemp = Number(event.target.value);
            freezerOutput.textContent = `${state.freezerTemp}°C`;
            persistState();
          },
        }),
        el("div", { className: "range-labels" }, [el("span", {}, "−24°C"), el("span", {}, "−14°C")]),
      ]),
    ]),
    el("div", { className: "section-heading compact" }, [
      el("div", {}, [
        el("h2", {}, "Notificaciones"),
        el("p", {}, "Elige qué avisos deseas recibir"),
      ]),
    ]),
    el(
      "section",
      { className: "settings-list" },
      alertRows.map((item) =>
        el("div", { className: "setting-row" }, [
          el("span", { className: "setting-icon" }, createIcon(item.icon)),
          el("div", { className: "grow" }, [
            el("strong", {}, item.title),
            el("p", {}, item.note),
          ]),
          renderToggle(state.notificationPrefs[item.key], item.title, (nextVal) => {
            state.notificationPrefs[item.key] = nextVal;
            persistState();
            render();
          }),
        ])
      )
    ),
    el("div", { className: "section-heading compact" }, [el("div", {}, [el("h2", {}, "Conexión")])]),
    el("section", { className: "connection-card" }, [
      el("div", { className: "wifi-icon" }, createIcon("wifi")),
      el("div", { className: "grow" }, [
        el("strong", {}, "Wi-Fi doméstico"),
        el("p", {}, "Conectado a red de casa · 2.4 / 5 GHz"),
      ]),
      el("span", { className: "connected-pill" }, "Excelente"),
      createIcon("chevron", 18),
    ]),
  ]);
}

function renderNotificationsModal() {
  if (!state.showNotifications) return null;

  return el("div", { className: "modal-backdrop" }, [
    el("div", { className: "modal-card" }, [
      el("div", { className: "modal-header" }, [
        el("h3", {}, "Notificaciones del refrigerador"),
        createButton({
          className: "text-button",
          onClick: () => {
            state.alerts.forEach((a) => {
              a.unread = false;
            });
            persistState();
            render();
          },
          children: "Marcar leídas",
        }),
      ]),
      ...state.alerts.map((alert) =>
        el("div", { className: "inventory-row" }, [
          el("div", {}, [
            el("strong", {}, alert.title),
            el("p", {}, alert.detail),
          ]),
          alert.unread ? el("span", { className: "warning-pill" }, "Nueva") : null,
        ])
      ),
      el("div", { className: "modal-actions" }, [
        createButton({
          className: "primary-button",
          onClick: () => {
            state.showNotifications = false;
            render();
          },
          children: "Cerrar",
        }),
      ]),
    ]),
  ]);
}

function renderAddItemModal() {
  if (!state.showAddItemModal) return null;

  const submitNewItem = () => {
    const cleanName = state.newItemName.trim();
    if (!cleanName) {
      showToast("Escribe el nombre del producto");
      return;
    }
    state.shoppingItems.push({
      id: Date.now(),
      name: cleanName,
      note: state.newItemNote.trim() || "Agregado manualmente",
      checked: false,
    });
    state.showAddItemModal = false;
    persistState();
    showToast(`"${cleanName}" agregado a la lista`);
  };

  return el("div", { className: "modal-backdrop" }, [
    el("div", { className: "modal-card" }, [
      el("div", { className: "modal-header" }, [
        el("h3", {}, "Agregar producto a la lista"),
      ]),
      el("div", { className: "field-group" }, [
        el("label", { for: "item-name-input" }, "Producto"),
        el("input", {
          id: "item-name-input",
          className: "field-input",
          placeholder: "Ej. Aguacate, Tortillas de maíz",
          value: state.newItemName,
          onInput: (e) => {
            state.newItemName = e.target.value;
          },
        }),
      ]),
      el("div", { className: "field-group" }, [
        el("label", { for: "item-note-input" }, "Nota (opcional)"),
        el("input", {
          id: "item-note-input",
          className: "field-input",
          placeholder: "Ej. Para guacamole del fin de semana",
          value: state.newItemNote,
          onInput: (e) => {
            state.newItemNote = e.target.value;
          },
        }),
      ]),
      el("div", { className: "modal-actions" }, [
        createButton({
          className: "secondary-button",
          onClick: () => {
            state.showAddItemModal = false;
            render();
          },
          children: "Cancelar",
        }),
        createButton({
          className: "primary-button",
          style: { marginTop: 0 },
          onClick: submitNewItem,
          children: "Guardar",
        }),
      ]),
    ]),
  ]);
}

function renderCurrentScreen() {
  if (state.screen === "recipes") return renderRecipesScreen();
  if (state.screen === "shopping") return renderShoppingScreen();
  if (state.screen === "settings") return renderSettingsScreen();
  return renderHomeScreen();
}

function render() {
  const root = document.getElementById("app");
  if (!root) return;

  const appContainer = el("div", { className: state.dark ? "app dark" : "app" }, [
    el("aside", { className: "desktop-sidebar" }, [
      el("div", { className: "brand" }, [
        el("span", {}, createIcon("leaf", 22)),
        el("strong", {}, "FreshKeeper"),
      ]),
      el(
        "nav",
        { "aria-label": "Navegación principal" },
        NAV_ITEMS.map((item) =>
          el(
            "button",
            {
              type: "button",
              className: state.screen === item.id ? "active" : "",
              onClick: () => {
                state.screen = item.id;
                state.activeItemMenuId = null;
                render();
              },
            },
            [createIcon(item.icon), el("span", {}, item.label)]
          )
        )
      ),
      el("div", { className: "sidebar-status" }, [
        el("span", { className: "status-line" }, [el("i"), " REFRIGERADOR EN LÍNEA"]),
        el("p", {}, "Todo en orden y fresco."),
      ]),
    ]),
    el("main", { className: "main-shell" }, [renderHeader(), renderCurrentScreen()]),
    el(
      "nav",
      { className: "bottom-nav", "aria-label": "Navegación principal" },
      NAV_ITEMS.map((item) =>
        el(
          "button",
          {
            type: "button",
            className: state.screen === item.id ? "active" : "",
            onClick: () => {
              state.screen = item.id;
              state.activeItemMenuId = null;
              render();
            },
          },
          [createIcon(item.icon, 21), el("span", {}, item.label)]
        )
      )
    ),
    renderNotificationsModal(),
    renderAddItemModal(),
    toastMessage ? el("div", { className: "toast", role: "status" }, toastMessage) : null,
  ]);

  root.replaceChildren(appContainer);
}

render();