/* global jQuery, flatpickr */

(function ($) {
  "use strict";

  // sidebar submenu collapsible js
  $(".sidebar-menu .dropdown").on("click", function () {
    const item = $(this);
    item.siblings(".dropdown").children(".sidebar-submenu").slideUp();
    item.siblings(".dropdown").removeClass("dropdown-open");
    item.siblings(".dropdown").removeClass("open");
    item.children(".sidebar-submenu").slideToggle();
    item.toggleClass("dropdown-open");
  });

  $(".sidebar-toggle").on("click", function () {
    $(this).toggleClass("active");
    $(".sidebar").toggleClass("active");
    $(".dashboard-main").toggleClass("active");
  });

  $(".sidebar-mobile-toggle").on("click", function () {
    $(".sidebar").addClass("sidebar-open");
    $("body").addClass("overlay-active");
  });

  $(".sidebar-close-btn").on("click", function () {
    $(".sidebar").removeClass("sidebar-open");
    $("body").removeClass("overlay-active");
  });
  // Keep the current sidebar section active, including internal/detail pages.
  $(function () {
    const sidebarLinks = $(".sidebar .sidebar-menu a[href]");
    if (!sidebarLinks.length) return;

    const routeGroups = {
      marketplace: ["marketplace"],
      "pending-purchases": ["pending-purchases"],
      "offers-sent": ["offer-sent"],
      "counters-received": ["counteroffer-received"],
      "purchased-vehicles": ["purchased-vehicles"],
      "active-listings": ["active-listing"],
      "pending-sales": ["pending-sales"],
      "offers-received": ["offers-received"],
      "counters-sent": ["counteroffer-sent"],
      "sold-vehicles": ["sold-vehicles"],
      draft: ["draft"],
      approvals: ["approvals"],
      settings: ["settings"],
      locations: ["management", "locations"],
      "fees-invoices": ["fees-invoices"],
      signup: ["signup"],
      "register-vehicle": ["register-vehicle"]
    };

    const normalizePath = function (value) {
      return decodeURIComponent(value || "")
        .replace(/\\/g, "/")
        .replace(/\/+/g, "/")
        .toLowerCase();
    };

    const currentPath = normalizePath(window.location.pathname);

    const getLinkPath = function (link) {
      try {
        return normalizePath(new URL(link.getAttribute("href"), window.location.href).pathname);
      } catch (error) {
        return normalizePath(link.getAttribute("href"));
      }
    };

    const pathHasSegment = function (path, segment) {
      return path.split("/").indexOf(segment) > -1;
    };

    const getRouteGroup = function (path) {
      let bestMatch = "";

      Object.keys(routeGroups).forEach(function (groupName) {
        routeGroups[groupName].forEach(function (segment) {
          if (pathHasSegment(path, segment) && segment.length > bestMatch.length) {
            bestMatch = groupName;
          }
        });
      });

      return bestMatch;
    };

    const currentGroup = getRouteGroup(currentPath);
    let activeLink = sidebarLinks.filter(function () {
      return getLinkPath(this) === currentPath;
    }).first();

    if (!activeLink.length && currentGroup) {
      activeLink = sidebarLinks.filter(function () {
        const linkGroup = this.getAttribute("data-menu") || getRouteGroup(getLinkPath(this));
        return linkGroup === currentGroup;
      }).first();
    }

    if (!activeLink.length) return;

    sidebarLinks.removeClass("active active-page").parent("li").removeClass("active-page");
    activeLink.addClass("active active-page").parent("li").addClass("active-page");

    const parentCollapse = activeLink.closest(".accordion-collapse");
    if (parentCollapse.length) {
      parentCollapse.addClass("show");

      const collapseId = parentCollapse.attr("id");
      if (collapseId) {
        $('[data-bs-target="#' + collapseId + '"]')
          .removeClass("collapsed")
          .attr("aria-expanded", "true");
      }
    }

    let parentItem = activeLink.parent();
    while (parentItem.is("li")) {
      parentItem = parentItem.parent().addClass("show").parent().addClass("open");
    }
  });
})(jQuery);

(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    const toolButtons = Array.from(document.querySelectorAll(".admin-tool-btn"));
    if (!toolButtons.length) return;

    const cmsUsers = [
      { name: "Harry Cavell", id: "1075" },
      { name: "Harry Carter", id: "0278" },
      { name: "Harry Franklin", id: "2687" },
      { name: "Harry Potting", id: "0619" }
    ];

    const accounts = [
      { name: "Harry Cavell", id: "1075", role: "Lead Trader", business: "Wheeler Dealer UK" },
      { name: "Harry Carter", id: "0278", role: "Lead Trader", business: "Pelican Cars Surrey" },
      { name: "Harry Franklin", id: "2687", role: "Lead Trader", business: "Harrow Auto Sales" },
      { name: "Harry Potting", id: "0619", role: "Lead Trader", business: "Elephant Motors Ltd" }
    ];

    const popupConfigs = [
      {
        buttonText: "Freeze CMS User",
        id: "freezeCmsUserToolModal",
        labelId: "freezeCmsUserToolLabel",
        title: "Freeze CMS User",
        titleClass: "",
        body: [
          "Freezing this User will pause all activity. The user can still access the CMS but cannot perform any actions until you unfreeze them.",
          "To unfreeze the user, go to 'Edit CMS Users' and reactivate them from there."
        ],
        dataset: "cms-users",
        placeholder: "Search here...",
        columns: ["Name", "#"],
        confirmText: "Freeze User",
        confirmClass: "text-blue"
      },
      {
        buttonText: "Delete CMS User",
        id: "deleteCmsUserToolModal",
        labelId: "deleteCmsUserToolLabel",
        title: "Delete CMS User",
        titleClass: "text-danger-main text-red",
        body: [
          "Deleting this user will remove them, and all of their data from the Motorspace CMS.",
          "Any accounts managed by this user at the time of its deletion will need to be re-assigned to a new user first."
        ],
        dataset: "cms-users",
        placeholder: "Search here...",
        columns: ["Name", "#"],
        note: "<strong>NOTE:</strong> This action cannot be undone.",
        confirmText: "Delete User",
        confirmClass: "text-red"
      },
      {
        buttonText: "Freeze Motorspace Account",
        id: "freezeMotorspaceAccountToolModal",
        labelId: "freezeMotorspaceAccountToolLabel",
        title: "Freeze Motorspace Account",
        titleClass: "",
        body: [
          "Freezing this Account will pause all activity. The user can still access their account but cannot perform any actions until you unfreeze them.",
          "To unfreeze the account, go to 'Account Options' and reactivate it from there."
        ],
        dataset: "accounts",
        placeholder: "Search user...",
        columns: ["Name", "#", "User Role", "Business Name"],
        confirmText: "Freeze Account",
        confirmClass: "text-blue"
      },
      {
        buttonText: "Delete Motorspace Account",
        id: "deleteMotorspaceAccountToolModal",
        labelId: "deleteMotorspaceAccountToolLabel",
        title: "Delete Motorspace Account",
        titleClass: "text-danger-main text-red",
        body: [
          "Deleting this Account will remove the Lead Trader, Team Members, and all associated data from the Motorspace platform.",
          "The account must be reviewed before deletion. This action cannot be undone."
        ],
        dataset: "accounts",
        placeholder: "Search user...",
        columns: ["Name", "#", "User Role", "Business Name"],
        note: "<strong>NOTE:</strong> This action cannot be undone.",
        confirmText: "Delete Account",
        confirmClass: "text-red"
      }
    ];

    const normalizeText = function (value) {
      return (value || "").replace(/\s+/g, " ").trim();
    };

    const escapeHtml = function (value) {
      return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
    };

    const buildModal = function (config) {
      const paragraphs = config.body.map(function (text) {
        return "<p>" + escapeHtml(text) + "</p>";
      }).join("");

      const headers = config.columns.map(function (heading) {
        return "<th>" + escapeHtml(heading) + "</th>";
      }).join("");

      const note = config.note
        ? '<p class="freeze-note text-12 pt-20 text-dark w-50">' + config.note + "</p>"
        : "";

      return [
        '<div class="modal fade" id="' + config.id + '" tabindex="-1" aria-labelledby="' + config.labelId + '" aria-hidden="true">',
        '  <div class="modal-dialog modal-dialog-centered modal-lg">',
        '    <div class="modal-content border-0 bg-transparent">',
        '      <div class="freeze-cms-popup text-center">',
        '        <div class="freeze-cms-cont">',
        '          <h2 class="' + config.titleClass + '" id="' + config.labelId + '">' + escapeHtml(config.title) + "</h2>",
        paragraphs,
        '          <div class="freeze-search-wrap" data-admin-tool-search="' + config.dataset + '">',
        '            <input type="text" class="form-control freeze-search-input text-12" placeholder="' + escapeHtml(config.placeholder) + '" data-admin-tool-input>',
        '            <div class="freeze-search-results d-none" data-admin-tool-results>',
        '              <table class="table mb-0 freeze-results-table">',
        '                <thead><tr>' + headers + "</tr></thead>",
        '                <tbody data-admin-tool-body></tbody>',
        "              </table>",
        "            </div>",
        "          </div>",
        note,
        "        </div>",
        '        <div class="freeze-popup-actions d-flex gap-10">',
        '          <button type="button" class="btn freeze-cancel-btn w-50" data-bs-dismiss="modal">Cancel</button>',
        '          <button type="button" class="btn freeze-submit-btn w-50 ' + config.confirmClass + '" disabled data-admin-tool-confirm>' + escapeHtml(config.confirmText) + "</button>",
        "        </div>",
        "      </div>",
        "    </div>",
        "  </div>",
        "</div>"
      ].join("");
    };

    const injectedModalIds = [];

    popupConfigs.forEach(function (config) {
      const matchingButtons = toolButtons.filter(function (button) {
        return normalizeText(button.textContent) === config.buttonText;
      });

      if (!matchingButtons.length) return;

      matchingButtons.forEach(function (button) {
        button.setAttribute("type", "button");
        button.setAttribute("data-bs-toggle", "modal");
        button.setAttribute("data-bs-target", "#" + config.id);
      });

      if (!document.getElementById(config.id)) {
        document.body.insertAdjacentHTML("beforeend", buildModal(config));
        injectedModalIds.push(config.id);
      }
    });

    if (!injectedModalIds.length) return;

    const datasets = {
      "cms-users": cmsUsers,
      accounts: accounts
    };

    const renderName = function (name) {
      const parts = name.split(" ");
      return "<strong>" + escapeHtml(parts[0]) + "</strong> " + escapeHtml(parts.slice(1).join(" "));
    };

    injectedModalIds.forEach(function (modalId) {
      const modal = document.getElementById(modalId);
      if (!modal) return;

      modal.querySelectorAll("[data-admin-tool-search]").forEach(function (wrap) {
        const input = wrap.querySelector("[data-admin-tool-input]");
        const results = wrap.querySelector("[data-admin-tool-results]");
        const body = wrap.querySelector("[data-admin-tool-body]");
        const confirmButton = modal.querySelector("[data-admin-tool-confirm]");
        const datasetName = wrap.getAttribute("data-admin-tool-search");
        const items = datasets[datasetName] || [];

        const closeResults = function () {
          results.classList.add("d-none");
        };

        const renderRows = function (rows) {
          body.innerHTML = "";

          rows.forEach(function (item) {
            const tr = document.createElement("tr");
            tr.innerHTML = datasetName === "accounts"
              ? "<td>" + renderName(item.name) + "</td><td>" + escapeHtml(item.id) + "</td><td>" + escapeHtml(item.role) + "</td><td>" + escapeHtml(item.business) + "</td>"
              : "<td>" + renderName(item.name) + "</td><td>" + escapeHtml(item.id) + "</td>";

            tr.addEventListener("click", function () {
              body.querySelectorAll("tr").forEach(function (row) {
                row.classList.remove("active");
              });
              tr.classList.add("active");
              input.value = item.name;
              confirmButton.disabled = false;
              closeResults();
            });

            body.appendChild(tr);
          });
        };

        input.addEventListener("input", function () {
          const term = input.value.trim().toLowerCase();

          if (!term) {
            confirmButton.disabled = true;
            closeResults();
            return;
          }

          const filtered = items.filter(function (item) {
            return item.name.toLowerCase().includes(term) ||
              item.id.includes(term) ||
              (item.business && item.business.toLowerCase().includes(term));
          });

          renderRows(filtered);
          results.classList.toggle("d-none", filtered.length === 0);
          confirmButton.disabled = true;
        });

        wrap.addEventListener("click", function (event) {
          event.stopPropagation();
        });
      });

      modal.addEventListener("hidden.bs.modal", function () {
        modal.querySelectorAll("[data-admin-tool-input]").forEach(function (input) {
          input.value = "";
        });
        modal.querySelectorAll("[data-admin-tool-body]").forEach(function (body) {
          body.innerHTML = "";
        });
        modal.querySelectorAll("[data-admin-tool-results]").forEach(function (results) {
          results.classList.add("d-none");
        });
        modal.querySelectorAll("[data-admin-tool-confirm]").forEach(function (button) {
          button.disabled = true;
        });
      });
    });

    document.addEventListener("click", function () {
      injectedModalIds.forEach(function (modalId) {
        const modal = document.getElementById(modalId);
        if (!modal) return;

        modal.querySelectorAll("[data-admin-tool-results]").forEach(function (results) {
          results.classList.add("d-none");
        });
      });
    });
  });
})();

(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    const actionButtons = Array.from(document.querySelectorAll("button"));
    if (!actionButtons.length) return;

    const normalizeText = function (value) {
      return (value || "").replace(/\s+/g, " ").trim();
    };

    const escapeHtml = function (value) {
      return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
    };

    const vehicleSummary = [
      '<h4 class="text-dark pt-15">Mercedes-Benz EQA 250</h4>',
      '<div class="text-12 text-secondary-light fw-semibold">140kW AMG Line Premium 66.5kWh 5dr Auto</div>',
      '<div class="active-plate-badge m-2">AB12 CDE</div>'
    ].join("");

    const popupConfigs = [
      {
        buttonText: "Deny User",
        id: "denyLeadApprovalModal",
        title: "Deny Approval?",
        titleClass: "text-red",
        body: [
          "By denying approval, you are stating that this account does not meet the requirements to trade on Motorspace. The user will have to re-register and re-submit an account for approval if they wish to try again."
        ],
        note: "<strong>NOTE:</strong>This action CANNOT be reversed. Do you wish to continue?",
        confirmText: "Deny approval",
        confirmClass: "text-red opacity-100"
      },
      {
        buttonText: "Freeze User",
        id: "quickFreezeUserModal",
        title: "Freeze CMS User",
        titleClass: "",
        body: [
          "Freezing this User will pause all activity. The user can still access the CMS but cannot perform any actions until you unfreeze them.",
          "To unfreeze the user, go to 'Edit CMS Users' and reactivate them from there."
        ],
        note: "<strong>NOTE:</strong> Freezing a CMS User will not freeze the accounts they manage.",
        confirmText: "Freeze User",
        confirmClass: "text-blue"
      },
      {
        buttonText: "Delete User",
        id: "quickDeleteUserModal",
        title: "Delete CMS User",
        titleClass: "text-red",
        body: [
          "Deleting this user will remove them, and all of their data from the Motorspace CMS.",
          "Any accounts managed by this user at the time of its deletion will need to be re-assigned to a new user first."
        ],
        note: "<strong>NOTE:</strong> This action CANNOT be reversed.",
        confirmText: "Delete User",
        confirmClass: "text-red"
      },
      {
        buttonText: "Transfer Account",
        id: "transferAccountModal",
        title: "Transfer Account",
        titleClass: "text-primary-700",
        body: ["Transfer this Motorspace Account to a new Account Manager."],
        extra: [
          '<div class="managed-accounts-title d-flex align-items-center gap-10 mt-4">',
          '  <div class="managed-icon"><img src="../../assets/images/super-admin.png" alt="managed accounts icon"></div>',
          "  <h6 class=\"mb-0\">Selected Account for Transfer</h6>",
          "</div>",
          '<div class="select-manager-section mt-20 text-start">',
          '  <label for="transferAccountManagerInput" class="select-manager-label mb-2">Select Account Manager for Transfer</label>',
          '  <input type="text" id="transferAccountManagerInput" class="form-control select-manager-input text-12" placeholder="Start typing...">',
          "</div>"
        ].join(""),
        confirmText: "Confirm Account Transfer",
        confirmClass: "text-primary-700"
      },
      {
        buttonText: "Freeze Account",
        id: "freezeAccountModal",
        title: "Freeze Account",
        titleClass: "text-blue",
        body: [
          "Freezing this Account will pause all activity. The user can still access their account but cannot perform any actions until you unfreeze them.",
          "To unfreeze the account, go to 'Account Options' and reactivate it from there."
        ],
        note: "<strong>NOTE:</strong> This will affect the selected Motorspace account.",
        confirmText: "Freeze Account",
        confirmClass: "text-blue"
      },
      {
        buttonText: "Delete Account",
        id: "deleteAccountModal",
        title: "Delete Account",
        titleClass: "text-red",
        body: [
          "Deleting this Account will remove the Lead Trader, Team Members, and all associated data from the Motorspace platform.",
          "The account must be reviewed before deletion. This action cannot be undone."
        ],
        note: "<strong>NOTE:</strong> This action CANNOT be reversed.",
        confirmText: "Delete Account",
        confirmClass: "text-red"
      },
      {
        buttonText: "Start Approval",
        id: "assignAccountManagerModal",
        title: "Assign Account Manager",
        titleClass: "text-primary-700",
        body: [
          "Before approving, assign an Account Manager to this account. They will take full responsibility for this accounts trade activity, finances and performance for the foreseeable."
        ],
        extra: [
          '<div class="freeze-cms-popup mt-4 text-start px-0">',
          '  <label for="assignManagerInput" class="select-manager-label mb-2">Select New Account Manager</label>',
          '  <input type="text" id="assignManagerInput" class="form-control select-manager-input" placeholder="Start typing...">',
          "</div>",
          '<div class="form-check mb-3 d-flex align-items-center gap-10">',
          '  <input class="form-check-input" type="checkbox" id="assignToSelfCheck">',
          '  <label class="checkbox-label text-primary text-500" for="assignToSelfCheck">Register Account to myself</label>',
          "</div>"
        ].join(""),
        note: "<strong>NOTE:</strong> Once granted approval, this account will have complete access to the Motorspace App. Do you wish to continue?",
        confirmText: "Approve Account",
        confirmClass: "text-green"
      },
      {
        buttonText: "Approve",
        id: "approveRequestModal",
        title: "Approve Request?",
        titleClass: "text-green",
        body: ["Are you sure you wish to approve this request?"],
        note: "<strong>NOTE:</strong> This action will update the request status.",
        confirmText: "Approve",
        confirmClass: "text-green"
      },
      {
        buttonText: "Decline",
        id: "declineRequestModal",
        title: "Decline Request?",
        titleClass: "text-red",
        body: ["Are you sure you wish to decline this request?"],
        note: "<strong>NOTE:</strong> This action CANNOT be reversed.",
        confirmText: "Decline",
        confirmClass: "text-red"
      },
      {
        buttonText: "Decline Listing",
        id: "declineListingModal",
        title: "Decline Listing?",
        titleClass: "text-red",
        body: [
          "Do you wish to decline this vehicle listing?",
          "<strong>This will remove it from the system.</strong>"
        ],
        extra: vehicleSummary,
        note: "<strong>NOTE:</strong>This action CANNOT be reversed.",
        confirmText: "Decline Listing",
        confirmClass: "text-red"
      },
      {
        buttonText: "Approve Listing",
        id: "approveListingModal",
        title: "Approve Listing?",
        titleClass: "text-green",
        body: [
          "Do you wish to approve this vehicle listing?",
          "If confirmed, this vehicle will be listed for sale on the Motorspace Marketplace."
        ],
        extra: vehicleSummary + '<div class="bg-neutral-200 popup-price-badge my-2"><span>Listing Price:</span><span>&pound;18,650</span></div>',
        note: "<strong>NOTE:</strong>This action CANNOT be reversed.",
        confirmText: "Approve Listing",
        confirmClass: "text-green"
      },
      {
        buttonText: "List Vehicle for Sale",
        id: "listVehicleModal",
        title: "List Vehicle?",
        titleClass: "text-green",
        body: ["Do you wish to list this vehicle for sale?"],
        extra: vehicleSummary + '<div class="bg-neutral-200 popup-price-badge my-2"><span>Listing Price:</span><span>&pound;15,550</span></div>',
        note: "<strong>NOTE:</strong> The vehicles seller will be notified.",
        confirmText: "List Vehicle",
        confirmClass: "text-green"
      },
      {
        buttonText: "Edit Listing Price",
        id: "setListingPriceModal",
        title: "Set Listing Price",
        titleClass: "",
        body: ["Set a reasonable listing price for this vehicle."],
        extra: [
          vehicleSummary,
          '<h5 class="text-dark fs-6 mt-3 fw-semibold">CAP Valuation</h5>',
          '<div class="cap-box w-50 m-auto">',
          '  <div class="w-100 p-4 cap-clean">',
          '    <div class="fw-semibold">Clean</div>',
          '    <div class="text-12 mb-5">(01/10/2025)</div>',
          '    <div class="fs-5 fw-bold">&pound;15,599</div>',
          "  </div>",
          "</div>",
          '<div class="popup-price-badge border my-2 py-1 text-14">',
          '  <label for="listingPriceInput" class="mb-0 d-inline fw-semibold text-nowrap">Listing Price:</label>',
          '  <input id="listingPriceInput" type="text" class="form-control border-0 shadow-none bg-transparent flex-grow-1">',
          "</div>"
        ].join(""),
        confirmText: "Update",
        confirmClass: "text-green"
      },
      {
        buttonText: "Delete Draft",
        id: "deleteDraftModal",
        title: "Delete Draft?",
        titleClass: "text-red",
        body: [
          "Do you wish to delete this draft?",
          "<strong>This will remove it from the system.</strong>"
        ],
        extra: vehicleSummary,
        note: "<strong>NOTE:</strong>This action CANNOT be reversed.",
        confirmText: "Delete Draft",
        confirmClass: "text-red"
      },
      {
        buttonText: "Update Price",
        id: "updatePriceModal",
        title: "Update Price",
        titleClass: "",
        body: ["Review and submit the updated listing price."],
        extra: [
          vehicleSummary,
          '<div class="popup-price-badge border my-2 py-1 text-14">',
          '  <label for="requestPriceInput" class="mb-0 d-inline fw-semibold text-nowrap">Updated Price:</label>',
          '  <input id="requestPriceInput" type="text" class="form-control border-0 shadow-none bg-transparent flex-grow-1">',
          "</div>"
        ].join(""),
        confirmText: "Submit",
        confirmClass: "text-primary-700"
      },
      {
        buttonText: "Remove Listing",
        id: "removeListingModal",
        title: "Remove Listing?",
        titleClass: "text-red",
        body: [
          "Do you wish to remove this vehicle listing?",
          "<strong>This will remove it from the marketplace.</strong>"
        ],
        extra: vehicleSummary,
        note: "<strong>NOTE:</strong>This action CANNOT be reversed.",
        confirmText: "Remove Listing",
        confirmClass: "text-red"
      },
      {
        buttonText: "Mark as Resolved",
        id: "markResolvedModal",
        title: "Everything Resolved?",
        titleClass: "text-green",
        body: ["Are you sure you wish to mark this report as 'Resolved'?"],
        note: "<strong>NOTE:</strong> This will close the report.",
        confirmText: "Mark as Resolved",
        confirmClass: "text-green"
      },
      {
        buttonText: "Cancel Sale",
        id: "cancelSaleModal",
        title: "Cancel Sale?",
        titleClass: "text-red",
        body: ["Are you sure you wish to cancel this sale?"],
        note: "<strong>NOTE:</strong> This action CANNOT be reversed.",
        confirmText: "Cancel Sale",
        confirmClass: "text-red"
      },
      {
        buttonText: "Cancel Sales",
        id: "cancelSaleModal",
        title: "Cancel Sale?",
        titleClass: "text-red",
        body: ["Are you sure you wish to cancel this sale?"],
        note: "<strong>NOTE:</strong> This action CANNOT be reversed.",
        confirmText: "Cancel Sale",
        confirmClass: "text-red"
      },
      {
        buttonText: "Freeze Sale",
        id: "freezeSaleModal",
        title: "Freeze Sale?",
        titleClass: "text-light-blue",
        body: ["Freeze this sale while the issue is being reviewed."],
        note: "<strong>NOTE:</strong> The sale will remain frozen until it is resolved.",
        confirmText: "Freeze Sale",
        confirmClass: "text-blue"
      },
      {
        buttonText: "Retract Sale",
        id: "retractSaleModal",
        title: "Retract Sale?",
        titleClass: "text-red",
        body: ["Are you sure you wish to retract this sale?"],
        note: "<strong>NOTE:</strong> This action CANNOT be reversed.",
        confirmText: "Retract Sale",
        confirmClass: "text-red"
      },
      {
        buttonText: "Price Adjustment",
        id: "priceAdjustmentModal",
        title: "Price Adjustment",
        titleClass: "",
        body: ["Review and update the sale price adjustment."],
        extra: [
          vehicleSummary,
          '<div class="popup-price-badge border my-2 py-1 text-14">',
          '  <label for="priceAdjustmentInput" class="mb-0 d-inline fw-semibold text-nowrap">Adjusted Price:</label>',
          '  <input id="priceAdjustmentInput" type="text" class="form-control border-0 shadow-none bg-transparent flex-grow-1">',
          "</div>"
        ].join(""),
        confirmText: "Update",
        confirmClass: "text-primary-700"
      },
      {
        buttonText: "BUY NOW",
        id: "buyNowModal",
        title: "Buy Now?",
        titleClass: "text-green fst-italic",
        body: ["Confirm that you want to purchase this vehicle now."],
        extra: vehicleSummary + '<div class="bg-neutral-200 popup-price-badge my-2"><span>Sale price:</span><span>&pound;15,550</span></div>',
        confirmText: "Buy Now",
        confirmClass: "text-green fst-italic"
      },
      {
        buttonText: "Send Offer",
        id: "leadTraderSendOfferModal",
        title: "Send Offer",
        titleClass: "text-blue",
        body: ["Send an offer for this vehicle."],
        extra: [
          vehicleSummary,
          '<div class="bg-neutral-200 popup-price-badge my-2"><span>Sale Price:</span><span>&pound;15,550</span></div>',
          '<div class="popup-price-badge border my-2 py-1 text-14">',
          '  <label for="leadTraderOfferInput" class="mb-0 d-inline fw-semibold text-nowrap">Your Offer:</label>',
          '  <input id="leadTraderOfferInput" type="text" class="form-control border-0 shadow-none bg-transparent flex-grow-1">',
          "</div>"
        ].join(""),
        confirmText: "Send offer",
        confirmClass: "text-blue"
      },
      {
        buttonText: "View/Accept Offer",
        id: "leadTraderIncomingOfferModal",
        title: "Incoming Offer",
        titleClass: "",
        body: ["Review this incoming offer and choose whether to accept, decline, or counter."],
        extra: vehicleSummary + '<div class="bg-neutral-200 popup-price-badge my-2"><span>Incoming Offer:</span><span>&pound;15,550</span></div>',
        confirmText: "Accept Offer",
        confirmClass: "text-green"
      },
      {
        buttonText: "View/Accept Offers",
        id: "leadTraderIncomingOffersModal",
        title: "Incoming Offers",
        titleClass: "",
        body: ["Review incoming offers for this vehicle."],
        extra: [
          vehicleSummary,
          '<div class="bg-neutral-200 popup-price-badge my-2"><span>Incoming Offer:</span><span>&pound;15,550</span></div>',
          '<div class="bg-neutral-200 popup-price-badge my-2"><span>Incoming Offer:</span><span>&pound;16,250</span></div>'
        ].join(""),
        confirmText: "Accept Offer",
        confirmClass: "text-green"
      },
      {
        buttonText: "View/Accept Counter",
        id: "leadTraderIncomingCounterModal",
        title: "Incoming Counteroffer",
        titleClass: "text-blue",
        body: ["Review this incoming counteroffer."],
        extra: vehicleSummary + '<div class="bg-neutral-200 popup-price-badge my-2"><span>Incoming Counter:</span><span>&pound;15,950</span></div>',
        confirmText: "Accept Counter",
        confirmClass: "text-green"
      },
      {
        buttonText: "Counteroffer",
        id: "leadTraderCounterofferModal",
        title: "Send Counteroffer",
        titleClass: "text-blue",
        body: ["Send a counteroffer for this vehicle."],
        extra: [
          vehicleSummary,
          '<div class="popup-price-badge border my-2 py-1 text-14">',
          '  <label for="leadTraderCounterInput" class="mb-0 d-inline fw-semibold text-nowrap">Your Counteroffer:</label>',
          '  <input id="leadTraderCounterInput" type="text" class="form-control border-0 shadow-none bg-transparent flex-grow-1">',
          "</div>"
        ].join(""),
        confirmText: "Send Counter",
        confirmClass: "text-blue"
      },
      {
        buttonText: "Remove Listings",
        id: "leadTraderRemoveListingModal",
        title: "Remove Listing?",
        titleClass: "text-orange",
        body: ["Do you wish to remove this listing?"],
        extra: vehicleSummary,
        confirmText: "Remove",
        confirmClass: "text-orange"
      },
      {
        buttonText: "Edit Price",
        id: "leadTraderReducePriceModal",
        title: "Reduce Price",
        titleClass: "",
        body: ["Update the listing price for this vehicle."],
        extra: [
          vehicleSummary,
          '<div class="bg-neutral-200 popup-price-badge my-2"><span>Listing Price:</span><span>&pound;15,550</span></div>',
          '<div class="popup-price-badge border my-2 py-1 text-14">',
          '  <label for="leadTraderPriceInput" class="mb-0 d-inline fw-semibold text-nowrap">New Price:</label>',
          '  <input id="leadTraderPriceInput" type="text" class="form-control border-0 shadow-none bg-transparent flex-grow-1">',
          "</div>"
        ].join(""),
        confirmText: "Update",
        confirmClass: "text-primary-700"
      },
      {
        buttonText: "Accept Purchase",
        id: "leadTraderAcceptPurchaseModal",
        title: "Accept Purchase?",
        titleClass: "text-green",
        body: ["Do you wish to accept this purchase request?"],
        extra: vehicleSummary,
        confirmText: "Accept Purchase",
        confirmClass: "text-green"
      },
      {
        buttonText: "Decline Purchase",
        id: "leadTraderDeclinePurchaseModal",
        title: "Decline Purchase?",
        titleClass: "text-red",
        body: ["Do you wish to decline this purchase request?"],
        note: "<strong>NOTE:</strong> This action CANNOT be reversed.",
        extra: vehicleSummary,
        confirmText: "Decline Purchase",
        confirmClass: "text-red"
      },
      {
        buttonText: "Finalise Sale",
        id: "leadTraderFinaliseSaleModal",
        title: "Finalise Sale?",
        titleClass: "text-green",
        body: ["Confirm that all sale details and documents are complete."],
        note: "<strong>NOTE:</strong> This will complete the sale workflow.",
        confirmText: "Finalise Sale",
        confirmClass: "text-green"
      },
      {
        buttonText: "View Documents",
        id: "leadTraderVehicleDocumentsModal",
        title: "Sent Vehicle Documents",
        titleClass: "",
        body: ["Review the sent vehicle documents for this sale."],
        extra: '<div class="active-notes-box h-80 mb-0 border-0 min-h-auto"><div class="active-notes-box-inner"><a href="#" class="text-14 text-blue fw-medium">file_name_v5_pages_nissanqashqai</a></div></div>',
        confirmText: "Okay",
        confirmClass: "text-primary-700"
      },
      {
        buttonText: "Vehicle Option",
        id: "leadTraderVehicleOptionsModal",
        title: "Vehicle Options",
        titleClass: "text-primary",
        body: ["Choose what you want to do for this sold vehicle."],
        extra: '<div class="d-grid gap-2"><button type="button" class="btn btn-view">Have a problem?</button><button type="button" class="btn btn-orange">Pay Fee Invoice</button></div>',
        confirmText: "Okay",
        confirmClass: "text-primary-700"
      },
      {
        buttonText: "Pay Fee Invoice",
        id: "leadTraderPayFeeInvoiceModal",
        title: "Pay Fee Invoice",
        titleClass: "text-orange",
        body: ["Review and pay the outstanding Motorspace fee invoice."],
        extra: '<div class="bg-neutral-200 popup-price-badge my-2"><span>Fee Invoice:</span><span>&pound;180.00</span></div>',
        confirmText: "Pay Invoice",
        confirmClass: "text-orange"
      },
      {
        buttonText: "View Invoices",
        id: "leadTraderViewInvoicesModal",
        title: "Statement Options",
        titleClass: "text-primary-700",
        body: ["Choose how you want to view or export invoices."],
        extra: '<div class="d-grid gap-2"><button type="button" class="btn btn-view">download as pdf</button><button type="button" class="btn btn-view">Print File</button></div>',
        confirmText: "Okay",
        confirmClass: "text-primary-700"
      },
      {
        buttonText: "Create",
        id: "leadTraderCreateTeamMemberModal",
        title: "Create a Team Member",
        titleClass: "text-primary-700",
        body: ["Create a new team member and assign their role and locations."],
        extra: '<div class="row g-2 text-start"><div class="col-6"><input class="form-control" placeholder="First name"></div><div class="col-6"><input class="form-control" placeholder="Last name"></div><div class="col-12"><input class="form-control" placeholder="Email address"></div></div>',
        confirmText: "Create",
        confirmClass: "text-green"
      },
      {
        buttonText: "Role Breakdowns",
        id: "leadTraderRoleBreakdownsModal",
        title: "Team Role Breakdowns",
        titleClass: "text-primary-700",
        body: ["Review the permissions available for each team role."],
        extra: '<div class="text-start"><h6>Sales Team</h6><p class="text-green text-14">List Vehicles, Sell Vehicles, Purchase Vehicles, Send Offers</p><h6>Sales Team with Approval</h6><p class="text-orange text-14">Actions require approval before completion.</p></div>',
        confirmText: "Okay",
        confirmClass: "text-primary-700"
      },
      {
        buttonText: "Delete Account Admin",
        id: "leadTraderDeleteAccountAdminModal",
        title: "Delete Account Admin?",
        titleClass: "text-red",
        body: ["Do you wish to delete this account admin?"],
        note: "<strong>NOTE:</strong> This action CANNOT be reversed.",
        confirmText: "Delete Account Admin",
        confirmClass: "text-red"
      },
      {
        buttonText: "Confirm & Submit",
        id: "leadTraderConfirmSubmitModal",
        title: "Confirm Price?",
        titleClass: "",
        body: ["Confirm the vehicle details and submit the listing."],
        extra: vehicleSummary + '<div class="bg-neutral-200 popup-price-badge my-2"><span>Listing Price:</span><span>&pound;15,550</span></div>',
        confirmText: "Accept & Continue",
        confirmClass: "text-orange"
      },
      {
        buttonText: "View Incoming Offer",
        id: "incomingOffersModal",
        title: "Incoming Offers",
        titleClass: "",
        body: ["Review the incoming offers on this vehicle and choose the next action."],
        extra: [
          vehicleSummary,
          '<div class="bg-lightblue text-blue popup-price-badge mw-100 my-2"><span>Incoming Offer:</span><span>&pound;15,550</span></div>',
          '<div class="bg-lightblue text-blue popup-price-badge mw-100 my-2"><span>Incoming Counteroffer:</span><span>&pound;16,250</span></div>',
          '<div class="bg-lightblue text-blue popup-price-badge mw-100 my-2"><span>Incoming Offer:</span><span>&pound;15,950</span></div>',
          '<div class="freeze-popup-actions mt-20 d-flex gap-10">',
          '  <button type="button" class="btn freeze-cancel-btn w-50" data-bs-dismiss="modal">Go Back</button>',
          '  <button type="button" class="btn freeze-submit-btn w-50 text-red" data-bs-toggle="modal" data-bs-target="#declineAllOffersModal">Decline All Offers</button>',
          "</div>"
        ].join(""),
        confirmText: "Accept Offer",
        confirmClass: "text-green"
      },
      {
        buttonText: "View Purchase Request",
        id: "approvePurchaseModal",
        title: "Approve Purchase?",
        titleClass: "text-green",
        body: ["The buyer wants to purchase this vehicle. Approve the purchase request to continue the sale."],
        extra: vehicleSummary + '<div class="green-badge text-green popup-price-badge my-2 mt-3"><span>Purchase Offer:</span><span>&pound;15,550</span></div>',
        confirmText: "Approve Purchase",
        confirmClass: "text-green"
      },
      {
        buttonText: "Accept Offer",
        id: "acceptOfferModal",
        title: "Accept Offer?",
        titleClass: "text-green",
        body: ["Do you wish to accept this offer?"],
        extra: vehicleSummary + '<div class="green-badge text-green popup-price-badge my-2"><span>Accept Offer:</span><span>&pound;15,550</span></div>',
        confirmText: "Accept Offer",
        confirmClass: "text-green"
      },
      {
        buttonText: "Counter",
        id: "submitCounterofferModal",
        title: "Submit Counteroffer?",
        titleClass: "",
        body: ["Submit a counteroffer for this vehicle."],
        extra: [
          vehicleSummary,
          '<div class="bg-lightblue popup-price-badge my-2 mt-3"><span>Incoming Offer:</span><span>&pound;15,550</span></div>',
          '<div class="popup-price-badge border my-2 py-1 text-14">',
          '  <label for="counterofferInput" class="mb-0 d-inline fw-semibold text-nowrap">Counteroffer:</label>',
          '  <input id="counterofferInput" type="text" class="form-control border-0 shadow-none bg-transparent flex-grow-1">',
          "</div>"
        ].join(""),
        confirmText: "Send Counteroffer",
        confirmClass: "text-blue fw-bold"
      },
      {
        buttonText: "Decline Offer",
        id: "declineOfferModal",
        title: "Decline Offer?",
        titleClass: "text-red",
        body: ["Do you wish to decline this offer?"],
        extra: vehicleSummary + '<div class="red-badge text-red popup-price-badge my-2"><span>Decline Offer:</span><span>&pound;15,550</span></div>',
        confirmText: "Decline Offer",
        confirmClass: "text-red"
      },
      {
        buttonText: "Decline All Offers",
        id: "declineAllOffersModal",
        title: "Decline All Offers?",
        titleClass: "text-red",
        body: ["Do you wish to decline all active offers for this vehicle?"],
        extra: vehicleSummary,
        note: "<strong>NOTE:</strong>This action CANNOT be reversed.",
        confirmText: "Decline All",
        confirmClass: "text-red"
      },
      {
        buttonText: "Approve Purchase",
        id: "approvePurchaseModal",
        title: "Approve Purchase?",
        titleClass: "text-green",
        body: ["Do you wish to approve this purchase?"],
        extra: vehicleSummary + '<div class="green-badge text-green popup-price-badge my-2 mt-3"><span>Purchase Offer:</span><span>&pound;15,550</span></div>',
        confirmText: "Approve Purchase",
        confirmClass: "text-green"
      }
    ];

    const buildParagraphs = function (items) {
      return items.map(function (text) {
        return text.indexOf("<") > -1
          ? '<p class="fw-medium text-14">' + text + "</p>"
          : '<p class="fw-medium text-14">' + escapeHtml(text) + "</p>";
      }).join("");
    };

    const buildModal = function (config) {
      const note = config.note
        ? '<p class="freeze-note text-12 pt-20 text-dark">' + config.note + "</p>"
        : "";

      return [
        '<div class="modal fade" id="' + config.id + '" tabindex="-1" aria-labelledby="' + config.id + 'Label" aria-hidden="true">',
        '  <div class="modal-dialog modal-dialog-centered modal-lg">',
        '    <div class="modal-content border-0 bg-transparent">',
        '      <div class="freeze-cms-popup text-center">',
        '        <div class="freeze-cms-cont">',
        '          <h2 class="' + config.titleClass + '" id="' + config.id + 'Label">' + escapeHtml(config.title) + "</h2>",
        buildParagraphs(config.body),
        config.extra || "",
        note,
        "        </div>",
        '        <div class="freeze-popup-actions w-100 d-flex gap-10">',
        '          <button type="button" class="btn freeze-cancel-btn w-50" data-bs-dismiss="modal">Cancel</button>',
        '          <button type="button" class="btn freeze-submit-btn w-50 ' + config.confirmClass + '">' + escapeHtml(config.confirmText) + "</button>",
        "        </div>",
        "      </div>",
        "    </div>",
        "  </div>",
        "</div>"
      ].join("");
    };

    popupConfigs.forEach(function (config) {
      const matchingButtons = actionButtons.filter(function (button) {
        return normalizeText(button.textContent) === config.buttonText;
      });

      if (!matchingButtons.length) return;

      matchingButtons.forEach(function (button) {
        if (button.classList.contains("opacity-25")) return;
        button.setAttribute("type", "button");
        button.setAttribute("data-bs-toggle", "modal");
        button.setAttribute("data-bs-target", "#" + config.id);
      });

      if (!document.getElementById(config.id)) {
        document.body.insertAdjacentHTML("beforeend", buildModal(config));
      }
    });
  });
})();

// upload profile picture preview js (only on pages that have these elements)
const uploadPhotoInput = document.getElementById("uploadPhoto");
const profilePreviewImg = document.getElementById("profilePreview");

if (uploadPhotoInput && profilePreviewImg) {
  uploadPhotoInput.addEventListener("change", function (e) {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please upload an image file");
      return;
    }

    const reader = new FileReader();
    reader.onload = function (event) {
      profilePreviewImg.src = event.target.result;
    };
    reader.readAsDataURL(file);
  });
}

// flatpickr initialization (guarded for pages where flatpickr is not loaded)
if (typeof flatpickr !== "undefined") {
  if (document.getElementById("startDate")) {
    flatpickr("#startDate", {
      dateFormat: "d M Y",
      allowInput: true,
    });
  }

  if (document.getElementById("endDate")) {
    flatpickr("#endDate", {
      dateFormat: "d M Y",
      allowInput: true,
    });
  }
}


(function () {
  var modalEl = document.getElementById("freezeCmsUserModal");
  if (!modalEl) return;

  var searchInput = document.getElementById("freezeCmsSearch");
  var resultsWrap = document.getElementById("freezeCmsResultsWrap");
  var resultsBody = document.getElementById("freezeCmsResultsBody");
  var confirmBtn = document.getElementById("freezeCmsUserConfirm");
  var popupBox = modalEl.querySelector(".freeze-cms-popup");

  var users = [
    { name: "Harry Cavell", id: "1075" },
    { name: "Harry Carter", id: "0278" },
    { name: "Harry Franklin", id: "2687" },
    { name: "Harry Potting", id: "0619" },
    { name: "Matt Wilson", id: "4021" },
    { name: "Jacob Walker", id: "1148" }
  ];



  function renderRows(items) {
    resultsBody.innerHTML = "";
    items.forEach(function (user) {
      var tr = document.createElement("tr");
      tr.innerHTML = "<td><strong>" + user.name.split(" ")[0] + "</strong> " + user.name.split(" ").slice(1).join(" ") + "</td><td>" + user.id + "</td>";
      tr.addEventListener("click", function () {
        searchInput.value = user.name;
        confirmBtn.disabled = false;
      });
      resultsBody.appendChild(tr);
    });
  }

  function handleSearch() {
    var term = searchInput.value.trim().toLowerCase();
    if (!term) {
      resultsWrap.classList.add("d-none");
      popupBox.classList.remove("has-results");
      confirmBtn.disabled = true;
      return;
    }

    var filtered = users.filter(function (user) {
      return user.name.toLowerCase().indexOf(term) > -1 || user.id.indexOf(term) > -1;
    });

    renderRows(filtered);
    resultsWrap.classList.toggle("d-none", filtered.length === 0);
    popupBox.classList.toggle("has-results", filtered.length > 0);
    confirmBtn.disabled = true;
  }

  searchInput.addEventListener("input", handleSearch);
  modalEl.addEventListener("hidden.bs.modal", function () {
    searchInput.value = "";
    resultsBody.innerHTML = "";
    resultsWrap.classList.add("d-none");
    popupBox.classList.remove("has-results");
    confirmBtn.disabled = true;
  });
})();


document.querySelectorAll('.custom-filter .dropdown-item').forEach(item => {
  item.addEventListener('click', function (e) {
    e.preventDefault();

    let dropdown = this.closest('.custom-filter');
    let button = dropdown.querySelector('.filter-btn');

    button.textContent = this.textContent;

    if (this.classList.contains('selected')) {
      button.classList.remove('active');
    } else {
      button.classList.add('active');
    }
  });
});

// Custom Promotion popup table interactions (scoped to this page section only)
document.addEventListener("DOMContentLoaded", function () {
  var section = document.querySelector("[data-custom-promotion-demo]");
  if (!section) return;

  var filterToggle = section.querySelector(".custom-promotion-filter-toggle");
  var filtersWrap = section.querySelector(".vehicle-filters-wrap");
  var selectAll = section.querySelector(".custom-promotion-select-all");
  var rowCheckboxes = Array.from(
    section.querySelectorAll(".custom-promotion-row-checkbox")
  );
  var bulkActionBar = section.querySelector("#cmsBulkActionBar");
  var bulkCount = bulkActionBar ? bulkActionBar.querySelector("small") : null;
  var topControls = section.querySelector(".top-controls");
  var accountCount = section.querySelector(".vehicle-account-count");

  function updateSelectionState() {
    var checkedCount = rowCheckboxes.filter(function (checkbox) {
      return checkbox.checked;
    }).length;
    var totalCount = rowCheckboxes.length;

    if (selectAll) {
      selectAll.checked = rowCheckboxes.length > 0 && checkedCount === rowCheckboxes.length;
      selectAll.indeterminate = checkedCount > 0 && checkedCount < rowCheckboxes.length;
    }

    rowCheckboxes.forEach(function (checkbox) {
      var row = checkbox.closest("tr");
      if (!row) return;
      row.classList.toggle("cms-row-selected", checkbox.checked);
    });

    if (bulkActionBar) {
      bulkActionBar.classList.toggle("is-visible", checkedCount > 0);
    }

    if (bulkCount) {
      bulkCount.textContent = checkedCount + " Selected";
    }

    if (topControls) {
      topControls.classList.toggle("d-none", checkedCount > 0);
    }

    if (accountCount) {
      accountCount.textContent = totalCount;
    }
  }

  if (filterToggle && filtersWrap) {
    // Toggle only this popup table's filter panel.
    filterToggle.addEventListener("click", function () {
      var isHidden = filtersWrap.classList.toggle("d-none");
      filterToggle.textContent = isHidden ? "Filters" : "Close Filter";
    });
  }

  if (selectAll) {
    // Select or clear all row checkboxes in this table.
    selectAll.addEventListener("change", function () {
      rowCheckboxes.forEach(function (checkbox) {
        checkbox.checked = selectAll.checked;
      });
      updateSelectionState();
    });
  }

  rowCheckboxes.forEach(function (checkbox) {
    checkbox.addEventListener("change", updateSelectionState);
  });

  updateSelectionState();
});

// Activity log sidebar toggle
function openActivityLog(target) {
  document.querySelectorAll(".activity-logs-sidebar").forEach(function (sidebar) {
    sidebar.classList.add("d-none");
  });

  document.querySelectorAll(".report-wrapper.activity-log-open").forEach(function (wrapper) {
    wrapper.classList.remove("activity-log-open");
  });

  if (!target) return;

  const wrapper = target.closest(".report-wrapper");
  if (wrapper) {
    wrapper.classList.add("activity-log-open");
  }
  target.classList.remove("d-none");
}

document.addEventListener("click", function (e) {
  const trigger = e.target.closest(".activity-log-btn");
  if (trigger) {
    const targetSelector = trigger.getAttribute("data-activity-target");
    const target =
      (targetSelector && document.querySelector(targetSelector)) ||
      trigger.closest("section")?.querySelector(".activity-logs-sidebar") ||
      document.querySelector(".activity-logs-sidebar");

    openActivityLog(target);
    return;
  }

  const closeTrigger = e.target.closest(".activity-log-close-trigger");
  if (closeTrigger) {
    openActivityLog(null);
  }
});

// Additional photo preview
const slots = document.querySelectorAll('.upload-slot');
const fileInput = document.getElementById('additionalPhotos');

let currentSlot = null;

if (slots.length && fileInput) {
  // When clicking any slot
  slots.forEach(slot => {
    slot.addEventListener('click', function () {
      currentSlot = this;
      fileInput.click();
    });
  });

  fileInput.addEventListener('change', function () {
    const file = this.files[0];
    if (!file || !currentSlot) return;

    const reader = new FileReader();

    reader.onload = function (e) {
      currentSlot.innerHTML = `
          <img src="${e.target.result}" alt="photo">
          <div class="remove-photo">&times;</div>
        `;
      currentSlot.classList.add('filled');

      currentSlot.querySelector('.remove-photo')
        .addEventListener('click', function (event) {
          event.stopPropagation();
          currentSlot.innerHTML = "";
          currentSlot.classList.remove('filled');
        });
    };

    reader.readAsDataURL(file);
    fileInput.value = "";
  });
}

// Vehicle filter panel toggle (non-destructive, delegated)
document.addEventListener("click", function (e) {
  const toggleBtn = e.target.closest(".vehicle-filter-toggle-btn");
  if (!toggleBtn) return;
  if (toggleBtn.closest(".tab-pane")) return;

  const topControls = toggleBtn.closest(".top-controls");
  if (!topControls) return;

  let sibling = topControls.nextElementSibling;
  while (sibling) {
    if (sibling.classList && sibling.classList.contains("vehicle-filters-wrap")) {
      const isHidden = sibling.classList.toggle("d-none");
      const originalLabel =
        toggleBtn.getAttribute("data-filter-label") ||
        toggleBtn.textContent.trim() ||
        "Filter";

      if (!toggleBtn.getAttribute("data-filter-label")) {
        toggleBtn.setAttribute("data-filter-label", originalLabel);
      }

      toggleBtn.textContent = isHidden ? originalLabel : "Close Filter";
      return;
    }
    sibling = sibling.nextElementSibling;
  }
});





document.addEventListener("DOMContentLoaded", function () {
  const tooltipTriggerList = document.querySelectorAll('[data-bs-toggle="tooltip"]');
  tooltipTriggerList.forEach(function (el) {
    new bootstrap.Tooltip(el);
  });
});



document.addEventListener("DOMContentLoaded", function () {

  const btn = document.getElementById("activityBtn");
  const panel = document.getElementById("activityPanel");
  const closeBtn = document.getElementById("closeActivity");

  if (!btn || !panel || !closeBtn) {
    return;
  }

  btn.addEventListener("click", function () {
    panel.style.display = "block";
  });

  closeBtn.addEventListener("click", function () {
    panel.style.display = "none";
  });

  document.addEventListener("click", function (e) {
    if (!panel.contains(e.target) && !btn.contains(e.target)) {
      panel.style.display = "none";
    }
  });

});



document.addEventListener("DOMContentLoaded", function () {
  const dropdownBtn = document.getElementById("showHideColumnsBtn");
  const dropdownMenu = document.getElementById("showHideColumnsMenu");

  const closeMenuBtn = document.getElementById("closeShowHideColumnsMenu");
  const closeMenuBtnSecond = document.getElementById("closeShowHideColumnsMenuSecond");

  const parentTabPane = dropdownBtn ? dropdownBtn.closest(".tab-pane") : null;
  const table = parentTabPane ? parentTabPane.querySelector("table.active-listing-table") : null;

  if (!dropdownBtn || !dropdownMenu || !table) return;

  const checkboxes = dropdownMenu.querySelectorAll("input[data-col-index]");

  const setColumnVisibility = (columnIndex, isVisible) => {
    table.querySelectorAll("tr").forEach((row) => {
      const cell = row.children[columnIndex];
      if (cell) {
        cell.style.display = isVisible ? "" : "none";
      }
    });
  };

  checkboxes.forEach((checkbox) => {
    checkbox.addEventListener("change", function () {
      const colIndex = Number(this.getAttribute("data-col-index"));
      setColumnVisibility(colIndex, this.checked);
    });
  });

  const closeDropdown = () => {
    const dropdownInstance = bootstrap.Dropdown.getOrCreateInstance(dropdownBtn);
    dropdownInstance.hide();
  };

  if (closeMenuBtn) {
    closeMenuBtn.addEventListener("click", closeDropdown);
  }

  if (closeMenuBtnSecond) {
    closeMenuBtnSecond.addEventListener("click", closeDropdown);
  }
});

document.addEventListener("DOMContentLoaded", function () {
  const filterWrap = document.querySelector("[data-pending-purchases-filter]");
  if (!filterWrap || typeof bootstrap === "undefined") return;

  const filterBtn = filterWrap.querySelector("#pendingPurchasesFilterBtn");
  const closeBtn = filterWrap.querySelector(".pending-purchase-filter-close");
  const filterOptions = filterWrap.querySelectorAll(".pending-purchase-filter-option");
  const purchaseCards = document.querySelectorAll(".pending-purchase-wrap-box[data-purchase-status]");
  if (!filterBtn || !filterOptions.length || !purchaseCards.length) return;

  const dropdownInstance = bootstrap.Dropdown.getOrCreateInstance(filterBtn);

  function applyPurchaseFilter(filterValue) {
    purchaseCards.forEach(function (card) {
      const cardStatus = card.getAttribute("data-purchase-status");
      const shouldShow = filterValue === "all" || cardStatus === filterValue;
      card.style.display = shouldShow ? "" : "none";
    });
  }

  function setActiveFilter(filterValue) {
    filterOptions.forEach(function (option) {
      const isActive = option.getAttribute("data-purchase-filter") === filterValue;
      option.classList.toggle("is-selected", isActive);

      const checkbox = option.querySelector(".pending-purchase-filter-check");
      if (checkbox) {
        checkbox.checked = isActive;
      }
    });

    applyPurchaseFilter(filterValue);
  }

  function handleFilterSelection(option) {
    const filterValue = option.getAttribute("data-purchase-filter") || "all";
    setActiveFilter(filterValue);
    dropdownInstance.hide();
  }

  if (closeBtn) {
    closeBtn.addEventListener("click", function (event) {
      event.preventDefault();
      dropdownInstance.hide();
    });
  }

  filterOptions.forEach(function (option) {
    option.addEventListener("click", function (event) {
      event.preventDefault();
      handleFilterSelection(option);
    });

    const checkbox = option.querySelector(".pending-purchase-filter-check");
    if (checkbox) {
      checkbox.addEventListener("click", function (event) {
        event.stopPropagation();
        handleFilterSelection(option);
      });
    }
  });

  setActiveFilter("all");
});



(function () {
  var modalEl = document.getElementById("freezeCmsUserModal");
  if (!modalEl) return;

  var searchInput = document.getElementById("freezeCmsSearch");
  var resultsWrap = document.getElementById("freezeCmsResultsWrap");
  var resultsBody = document.getElementById("freezeCmsResultsBody");
  var confirmBtn = document.getElementById("freezeCmsUserConfirm");
  var popupBox = modalEl.querySelector(".freeze-cms-popup");

  var users = [
    { name: "Harry Cavell", id: "1075" },
    { name: "Harry Carter", id: "0278" },
    { name: "Harry Franklin", id: "2687" },
    { name: "Harry Potting", id: "0619" },
    { name: "Matt Wilson", id: "4021" },
    { name: "Jacob Walker", id: "1148" }
  ];



  function renderRows(items) {
    resultsBody.innerHTML = "";
    items.forEach(function (user) {
      var tr = document.createElement("tr");
      tr.innerHTML = "<td><strong>" + user.name.split(" ")[0] + "</strong> " + user.name.split(" ").slice(1).join(" ") + "</td><td>" + user.id + "</td>";
      tr.addEventListener("click", function () {
        searchInput.value = user.name;
        confirmBtn.disabled = false;
      });
      resultsBody.appendChild(tr);
    });
  }

  function handleSearch() {
    var term = searchInput.value.trim().toLowerCase();
    if (!term) {
      resultsWrap.classList.add("d-none");
      popupBox.classList.remove("has-results");
      confirmBtn.disabled = true;
      return;
    }

    var filtered = users.filter(function (user) {
      return user.name.toLowerCase().indexOf(term) > -1 || user.id.indexOf(term) > -1;
    });

    renderRows(filtered);
    resultsWrap.classList.toggle("d-none", filtered.length === 0);
    popupBox.classList.toggle("has-results", filtered.length > 0);
    confirmBtn.disabled = true;
  }

  searchInput.addEventListener("input", handleSearch);
  modalEl.addEventListener("hidden.bs.modal", function () {
    searchInput.value = "";
    resultsBody.innerHTML = "";
    resultsWrap.classList.add("d-none");
    popupBox.classList.remove("has-results");
    confirmBtn.disabled = true;
  });
})();

// Freeze Motorspace Account search dropdown
document.addEventListener("DOMContentLoaded", function () {
  var searchInput = document.getElementById("freezeMotorAccountSearch");
  var resultsWrap = document.getElementById("freezeMotorAccountResultsWrap");
  var resultsBody = document.getElementById("freezeMotorAccountResultsBody");
  var confirmBtn = document.getElementById("freezeMotorAccountConfirm");

  if (!searchInput || !resultsWrap || !resultsBody || !confirmBtn) {
    return;
  }

  // Sample account data for the popup dropdown table.
  var accounts = [
    {
      name: "Harry Cavell",
      id: "1075",
      role: "Lead Trader",
      business: "Wheeler Dealer UK"
    },
    {
      name: "Harry Carter",
      id: "0278",
      role: "Lead Trader",
      business: "Pelican Cars Surrey"
    },
    {
      name: "Harry Franklin",
      id: "2687",
      role: "Lead Trader",
      business: "Harrow Auto Sales"
    },
    {
      name: "Harry Potting",
      id: "0619",
      role: "Lead Trader",
      business: "Elephant Motors Ltd"
    }
  ];

  function formatName(name) {
    var parts = name.split(" ");
    var firstName = parts.shift() || "";
    var lastName = parts.join(" ");

    return '<span class="account-name"><strong>' + firstName + "</strong>" +
      (lastName ? " " + lastName : "") + "</span>";
  }

  function openResults() {
    resultsWrap.classList.remove("d-none");
  }

  function closeResults() {
    resultsWrap.classList.add("d-none");
  }

  function renderRows(items) {
    resultsBody.innerHTML = "";

    items.forEach(function (account) {
      var row = document.createElement("tr");

      row.innerHTML =
        "<td>" + formatName(account.name) + "</td>" +
        '<td class="account-id">' + account.id + "</td>" +
        "<td>" + account.role + "</td>" +
        "<td>" + account.business + "</td>";

      // Select a row and copy the chosen account name back into the input.
      row.addEventListener("click", function () {
        resultsBody.querySelectorAll("tr").forEach(function (tableRow) {
          tableRow.classList.remove("is-selected");
        });

        row.classList.add("is-selected");
        searchInput.value = account.name;
        confirmBtn.disabled = false;
        closeResults();
      });

      resultsBody.appendChild(row);
    });
  }

  function filterAccounts() {
    var term = searchInput.value.trim().toLowerCase();
    var filteredAccounts = accounts.filter(function (account) {
      return (
        account.name.toLowerCase().indexOf(term) > -1 ||
        account.id.toLowerCase().indexOf(term) > -1 ||
        account.role.toLowerCase().indexOf(term) > -1 ||
        account.business.toLowerCase().indexOf(term) > -1
      );
    });

    renderRows(filteredAccounts);
    resultsWrap.classList.toggle("d-none", filteredAccounts.length === 0);
    confirmBtn.disabled = true;
  }

  // Show all rows when the user focuses the field so it behaves like a dropdown.
  searchInput.addEventListener("focus", function () {
    renderRows(accounts);
    openResults();
  });

  // Filter the dropdown rows as the user types.
  searchInput.addEventListener("input", filterAccounts);

  // Close the dropdown when clicking anywhere outside the search area.
  document.addEventListener("click", function (event) {
    var clickedInsideSearch = event.target.closest(".freeze-account-search-wrap");
    if (!clickedInsideSearch) {
      closeResults();
    }
  });
});



(function () {
  function adjustVisibleTables(container) {
    if (!window.jQuery || !jQuery.fn || !jQuery.fn.dataTable) {
      return;
    }

    var $container = jQuery(container);
    $container.find('table:visible').each(function () {
      if (jQuery.fn.dataTable.isDataTable(this)) {
        jQuery(this).DataTable().columns.adjust();
      }
    });
  }

  function setupRequestSections(parentPane) {
    var receivedContent = parentPane.querySelector('[id$="accountsTabsContent"]:not([id$="accountsTabsContentSecondary"])');
    var sentContent = parentPane.querySelector('[id$="accountsTabsContentSecondary"]');

    if (!receivedContent || !sentContent) {
      return;
    }

    var receivedTabs = parentPane.querySelectorAll('[id$="-pending-tab"], [id$="-complete-tab"]');
    var sentTabs = parentPane.querySelectorAll('[id$="-pending-tab-secondary"], [id$="-complete-tab-secondary"]');

    function showReceived() {
      receivedContent.classList.remove('d-none');
      sentContent.classList.add('d-none');
      requestAnimationFrame(function () {
        adjustVisibleTables(receivedContent);
      });
      setTimeout(function () {
        adjustVisibleTables(receivedContent);
      }, 60);
    }

    function showSent() {
      sentContent.classList.remove('d-none');
      receivedContent.classList.add('d-none');
      requestAnimationFrame(function () {
        adjustVisibleTables(sentContent);
      });
      setTimeout(function () {
        adjustVisibleTables(sentContent);
      }, 60);
    }

    receivedTabs.forEach(function (tab) {
      tab.addEventListener('click', showReceived);
      tab.addEventListener('shown.bs.tab', showReceived);
    });

    sentTabs.forEach(function (tab) {
      tab.addEventListener('click', showSent);
      tab.addEventListener('shown.bs.tab', showSent);
    });

    showReceived();
  }

  var parentPanes = document.querySelectorAll('#vehicleDraftTabContent > .tab-pane');
  parentPanes.forEach(setupRequestSections);
})();


// Select days
(function () {
  const menu = document.getElementById("resultsRangeMenu");
  const labelEl = document.getElementById("resultsRangeLabel");

  if (!menu || !labelEl) return;

  const inputs = Array.from(
    menu.querySelectorAll('input.form-check-input[type="checkbox"]')
  );

  function getOptionLabel(input) {
    const itemLabel = menu.querySelector('label[for="' + input.id + '"]');
    return itemLabel ? itemLabel.textContent.trim() : "Select option";
  }

  function syncButtonLabel() {
    const selected = inputs.find((input) => input.checked);
    if (selected) {
      labelEl.textContent = getOptionLabel(selected);
      labelEl.classList.remove("text-muted");
    } else {
      labelEl.textContent = "Select option";
      labelEl.classList.add("text-muted");
    }
  }

  inputs.forEach((input) => {
    input.addEventListener("change", function () {
      if (this.checked) {
        inputs.forEach((other) => {
          if (other !== this) other.checked = false;
        });
      }
      syncButtonLabel();
    });
  });

  syncButtonLabel();
})();



// Edit forms//


document.addEventListener("DOMContentLoaded", function () {

  const fields = document.querySelectorAll(".editable-field");

  fields.forEach(function (field) {
    const wrapper = field.closest(".input-edit-wrapper");
    const icon = wrapper.querySelector(".edit-icon");

    // If field has value after submit
    if (field.value.trim() !== "") {
      field.setAttribute("readonly", true);
      icon.classList.remove("d-none");
    }

    // Click pencil → enable editing
    icon.addEventListener("click", function () {
      field.removeAttribute("readonly");
      field.focus();
    });

    // On blur → if value exists make readonly again
    field.addEventListener("blur", function () {
      if (field.value.trim() !== "") {
        field.setAttribute("readonly", true);
      }
    });
  });

});

// Editable vehicle form fields
document.addEventListener("DOMContentLoaded", function () {
  const editableForms = document.querySelectorAll("form[data-lock-filled-fields]");

  editableForms.forEach(function (form, formIndex) {
    let submitAction = "";
    const title = form.querySelector("[data-vehicle-form-title]");
    const titleText = form.querySelector("[data-vehicle-form-title-text]");
    const helpText = form.querySelector("[data-vehicle-form-help]");
    const undoChangesButton = form.querySelector("[data-undo-changes]");
    const fields = Array.from(
      form.querySelectorAll('input[type="text"].input-blue, textarea.input-blue')
    );

    if (!fields.length) {
      return;
    }

    const storageKey =
      "editable-form:" +
      window.location.pathname +
      ":" +
      (form.getAttribute("id") || formIndex);

    function getSavedValues() {
      try {
        return JSON.parse(window.localStorage.getItem(storageKey)) || [];
      } catch (error) {
        return [];
      }
    }

    function saveValues() {
      const values = fields.map(function (field) {
        return field.value;
      });
      window.localStorage.setItem(storageKey, JSON.stringify(values));
    }

    function ensureWrapper(field) {
      let wrapper = field.closest(".input-edit-wrapper");

      if (!wrapper) {
        wrapper = document.createElement("div");
        wrapper.className = "input-edit-wrapper";
        field.parentNode.insertBefore(wrapper, field);
        wrapper.appendChild(field);
      }

      wrapper.classList.toggle(
        "is-textarea",
        field.tagName.toLowerCase() === "textarea"
      );

      let icon = wrapper.querySelector(".edit-icon");
      if (!icon) {
        icon = document.createElement("button");
        icon.type = "button";
        icon.className = "edit-icon d-none";
        icon.setAttribute("aria-label", "Edit field");
        icon.innerHTML = '<img src="../../assets/images/edit.png">';
        wrapper.appendChild(icon);
      }

      return icon;
    }

    function setFieldState(field, icon, shouldLock) {
      if (shouldLock) {
        field.setAttribute("readonly", "readonly");
        field.classList.add("editable-field", "is-readonly");
        icon.classList.remove("d-none");
        return;
      }

      field.removeAttribute("readonly");
      field.classList.add("editable-field");
      field.classList.remove("is-readonly");
      icon.classList.add("d-none");
    }

    function syncModifiedState(field) {
      const originalValue = (field.getAttribute("data-original-value") || "").trim();
      const currentValue = field.value.trim();
      const isModified =
        originalValue !== "" && currentValue !== "" && currentValue !== originalValue;

      field.classList.toggle("is-modified", isModified);
    }

    const savedValues = getSavedValues();

    fields.forEach(function (field, fieldIndex) {
      field.setAttribute("data-original-value", field.value);

      if (
        typeof savedValues[fieldIndex] === "string" &&
        field.value.trim() === ""
      ) {
        field.value = savedValues[fieldIndex];
      }

      const icon = ensureWrapper(field);
      setFieldState(field, icon, false);
      syncModifiedState(field);

      icon.addEventListener("click", function () {
        setFieldState(field, icon, false);
        field.focus();
      });

      field.addEventListener("input", function () {
        setFieldState(field, icon, false);
        syncModifiedState(field);
        saveValues();
      });
    });

    form.querySelectorAll('button[type="submit"]').forEach(function (button) {
      button.addEventListener("click", function () {
        submitAction = button.hasAttribute("data-draft-action") ? "draft" : "submit";
      });
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      fields.forEach(function (field) {
        const icon = ensureWrapper(field);
        setFieldState(field, icon, field.value.trim() !== "");
        syncModifiedState(field);
      });

      if (submitAction === "draft") {
        const submitButton = form.querySelector("[data-submit-action]");

        if (titleText) {
          titleText.textContent = "Verify vehicle info";
        }

        if (title) {
          title.classList.remove("text-orange");
        }

        if (submitButton) {
          submitButton.classList.remove("btn-orange");
          submitButton.classList.add("btn-primary");
        }
      }

      if (submitAction === "submit") {
        if (helpText) {
          helpText.innerHTML =
            '<img src="../../assets/images/lead/material-info.png" alt="info icon" class="m-0"> You are submitting changes to the pre-filled DVLA data provided. Therefore this vehicle will be sent for review before being registered.';
          helpText.classList.remove("d-none");
        }

        if (undoChangesButton) {
          undoChangesButton.classList.remove("d-none");
        }
      }

      saveValues();
      submitAction = "";
    });
  });
});

// Vehicle form option buttons
document.addEventListener("click", function (event) {
  const button = event.target.closest(
    '.registration-form .field-row .btn:not([type="submit"])'
  );

  if (!button) {
    return;
  }

  event.preventDefault();

  const group =
    button.closest(".d-flex") ||
    button.closest(".grid-3") ||
    button.closest(".grid-4");

  if (!group) {
    button.classList.toggle("active");
    return;
  }

  group.querySelectorAll(".btn").forEach(function (groupButton) {
    groupButton.classList.remove("active");
  });

  button.classList.add("active");
});



// Radio options with opt-in initial state via data-checked
document.addEventListener("DOMContentLoaded", function () {
  const radioGroups = document.querySelectorAll(".custom-option input[type='radio']");

  if (!radioGroups.length) {
    return;
  }

  radioGroups.forEach(function (radio) {
    radio.checked = radio.dataset.checked === "true";
    radio.dataset.wasChecked = radio.checked ? "true" : "false";

    radio.addEventListener("mousedown", function () {
      this.dataset.wasChecked = this.checked ? "true" : "false";
    });

    radio.addEventListener("click", function () {
      const sameGroup = Array.from(radioGroups).filter(function (candidate) {
        return candidate.name === radio.name;
      });

      if (this.dataset.wasChecked === "true") {
        this.checked = false;
        this.dataset.checked = "false";
        this.dataset.wasChecked = "false";
        return;
      }

      sameGroup.forEach(function (sibling) {
        sibling.dataset.checked = sibling.checked ? "true" : "false";
        sibling.dataset.wasChecked = "false";
      });

      this.checked = true;
      this.dataset.checked = "true";
      this.dataset.wasChecked = "true";
    });
  });
});


//Btn Shield//

document.addEventListener('DOMContentLoaded', function () {
  var notificationTrigger = document.querySelector('.notification-trigger');
  var notificationPanel = document.querySelector('.notification-panel');
  var notificationPanelClose = document.querySelector('.notification-panel-close');
  var accountTrigger = document.querySelector('.btn-shield');
  var accountCard = document.querySelector('.account-card');
  var accountCardCloseTriggers = document.querySelectorAll('.account-card-close-trigger');

  if (notificationTrigger && notificationPanel) {
    notificationTrigger.addEventListener('click', function (event) {
      event.preventDefault();
      notificationPanel.classList.add('is-open');
    });
  }

  if (notificationPanelClose && notificationPanel) {
    notificationPanelClose.addEventListener('click', function () {
      notificationPanel.classList.remove('is-open');
    });
  }

  if (accountTrigger && accountCard) {
    accountTrigger.addEventListener('click', function (event) {
      event.preventDefault();
      event.stopPropagation();
      accountCard.classList.remove('d-none');
    });

    accountCard.addEventListener('click', function (event) {
      event.stopPropagation();
    });

    accountCardCloseTriggers.forEach(function (trigger) {
      trigger.addEventListener('click', function (event) {
        event.preventDefault();
        event.stopPropagation();
        accountCard.classList.add('d-none');
      });
    });

    document.addEventListener('click', function (event) {
      var clickedTrigger = accountTrigger.contains(event.target);
      var clickedCard = accountCard.contains(event.target);

      if (!clickedTrigger && !clickedCard) {
        accountCard.classList.add('d-none');
      }
    });
  }
});

//notification-trigger //

document.addEventListener('DOMContentLoaded', function () {
  var notificationTrigger = document.querySelector('.notification-trigger');
  var notificationPanel = document.querySelector('.notification-panel');
  var notificationPanelClose = document.querySelector('.notification-panel-close');

  if (notificationTrigger && notificationPanel) {
    notificationTrigger.addEventListener('click', function (event) {
      event.preventDefault();
      notificationPanel.classList.add('is-open');
    });
  }

  if (notificationPanelClose && notificationPanel) {
    notificationPanelClose.addEventListener('click', function () {
      notificationPanel.classList.remove('is-open');
    });
  }
});


//BIz Popus //

document.querySelectorAll('.biz-hover').forEach(function (wrapper) {
  const name = wrapper.querySelector('.biz-name');
  const popup = wrapper.querySelector('.biz-popup');
  let hideTimer = null;

  if (!name || !popup) {
    return;
  }

  function positionPopup() {
    const rect = name.getBoundingClientRect();

    popup.style.display = "block";
    const popupHeight = popup.offsetHeight;
    const spaceBelow = window.innerHeight - rect.bottom;

    if (spaceBelow < popupHeight + 20) {
      popup.style.top = (rect.top - popupHeight - 10) + "px";
      popup.classList.remove("arrow-top");
      popup.classList.add("arrow-bottom");
    } else {
      popup.style.top = (rect.bottom + 10) + "px";
      popup.classList.remove("arrow-bottom");
      popup.classList.add("arrow-top");
    }

    popup.style.left = rect.left + "px";
  }

  function showPopup() {
    if (hideTimer) {
      clearTimeout(hideTimer);
      hideTimer = null;
    }

    positionPopup();
  }

  function hidePopup() {
    if (hideTimer) {
      clearTimeout(hideTimer);
    }

    hideTimer = setTimeout(function () {
      popup.style.display = "none";
    }, 120);
  }

  wrapper.addEventListener('mouseenter', showPopup);
  wrapper.addEventListener('mouseleave', function (event) {
    if (event.relatedTarget && wrapper.contains(event.relatedTarget)) {
      return;
    }

    hidePopup();
  });

  popup.addEventListener('mouseenter', showPopup);
});
