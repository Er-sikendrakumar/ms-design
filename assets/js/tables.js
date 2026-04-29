
(function ($) {
  "use strict";

  function byIdValue(id) {
    return $('[id="' + id + '"]');
  }

  function pickByIndex($set, index) {
    if (!$set || !$set.length) return $();
    return $set.eq(Math.min(index, $set.length - 1));
  }

  function keepSidebarPageActive() {
    const nk = window.location;
    let o = $("ul#sidebar-menu a")
      .filter(function () {
        return this.href === nk;
      })
      .addClass("active-page")
      .parent()
      .addClass("active-page");

    while (o.is("li")) {
      o = o.parent().addClass("show").parent().addClass("open");
    }
  }

  function initDashboardTable() {
    const dashboardTable = $("#salesTable");
    if (!dashboardTable.length) return;

    dashboardTable.DataTable({
      paging: false,
      searching: false,
      ordering: true,
      info: false,
      lengthChange: false,
      pageLength: 8,
      columnDefs: [{ orderable: false, targets: 7 }],
    });
  }

  function initBasicManagedTables(config) {
    const $tables = byIdValue(config.tableId);
    if (!$tables.length) return;

    const $searchInputs = config.searchInputId ? byIdValue(config.searchInputId) : $();
    const $searchByInputs = config.searchById ? byIdValue(config.searchById) : $();
    const $countEls = config.countId ? byIdValue(config.countId) : $();
    const $refreshBtns = config.refreshId ? byIdValue(config.refreshId) : $();

    $tables.each(function (index) {
      const tableEl = $(this);
      if ($.fn.dataTable.isDataTable(tableEl[0])) return;

      const table = tableEl.DataTable({
        paging: true,
        searching: true,
        ordering: true,
        info: false,
        lengthChange: false,
        pageLength: 10,
        pagingType: "numbers",
        dom: "<'row dt-row'<'col-sm-12'tr>><'row mt-3 dt-pagination-row'<'col-sm-12 d-flex justify-content-center'p>>",
        columnDefs: [{ orderable: false, targets: config.orderDisabledTargets || [-1] }],
      });

      const $searchInput = pickByIndex($searchInputs, index);
      const $searchBy = pickByIndex($searchByInputs, index);
      const $countEl = pickByIndex($countEls, index);
      const $refreshBtn = pickByIndex($refreshBtns, index);

      function updateCount() {
        if ($countEl.length) {
          $countEl.text(table.rows({ search: "applied" }).count());
        }
      }

      function applySearch() {
        if (!$searchInput.length) return;

        const query = $searchInput.val() || "";
        const selectedColumn = $searchBy.length ? $searchBy.val() : "all";

        table.search("");
        table.columns().search("");

        if (selectedColumn === "all") {
          table.search(query).draw();
        } else {
          table.column(parseInt(selectedColumn, 10)).search(query).draw();
        }
      }

      if ($searchInput.length) {
        $searchInput.on("keyup", function () {
          applySearch();
        });
      }

      if ($searchBy.length) {
        $searchBy.on("change", function () {
          applySearch();
        });
      }

      if ($refreshBtn.length) {
        $refreshBtn.on("click", function () {
          if ($searchInput.length) $searchInput.val("");
          if ($searchBy.length) $searchBy.val(config.defaultSearchBy || "all");
          table.search("");
          table.columns().search("");
          table.order([config.defaultSortColumn || 1, config.defaultSortDir || "asc"]).draw();
        });
      }

      if (typeof config.onInit === "function") {
        config.onInit({
          table: table,
          tableEl: tableEl,
          tableIndex: index,
          searchInput: $searchInput,
          searchBy: $searchBy,
        });
      }

      table.on("draw", function () {
        updateCount();
        if (typeof config.onDraw === "function") {
          config.onDraw({ table: table, tableEl: tableEl, tableIndex: index });
        }
      });

      updateCount();
      if (typeof config.onReady === "function") {
        config.onReady({ table: table, tableEl: tableEl, tableIndex: index });
      }
    });
  }

  function initCmsUserAccessTable() {
    const $cmsTables = byIdValue("cmsUserAccessTable");
    const $selectAllUsers = byIdValue("selectAllUsers");
    if (!$cmsTables.length || !$selectAllUsers.length) return;

    initBasicManagedTables({
      tableId: "cmsUserAccessTable",
      searchInputId: "cmsSearchInput",
      searchById: "cmsSearchBy",
      countId: "cmsAccountCount",
      refreshId: "cmsRefreshBtn",
      defaultSearchBy: "2",
      defaultSortColumn: 1,
      defaultSortDir: "asc",
      orderDisabledTargets: [0, 7],
      onInit: function (ctx) {
        const table = ctx.table;
        const tableEl = ctx.tableEl;
        const tableIndex = ctx.tableIndex;

        const selectAllUsers = pickByIndex($selectAllUsers, tableIndex);
        const bulkActionBar = pickByIndex(byIdValue("cmsBulkActionBar"), tableIndex);
        const newUserBtn = pickByIndex(byIdValue("cmsNewUserBtn"), tableIndex);
        const refreshBtn = pickByIndex(byIdValue("cmsRefreshBtn"), tableIndex);

        function syncSelectAllState() {
          const currentPageRows = table
            .rows({ page: "current" })
            .nodes()
            .to$()
            .find(".row-checkbox, .vehicle-row-checkbox");
          const checkedCount = currentPageRows.filter(":checked").length;

          selectAllUsers.prop(
            "checked",
            currentPageRows.length > 0 && checkedCount === currentPageRows.length
          );
          selectAllUsers.prop(
            "indeterminate",
            checkedCount > 0 && checkedCount < currentPageRows.length
          );
        }

        function updateBulkSelectionUI() {
          const allRows = table.rows().nodes().to$();
          const checkedBoxes = allRows.find(".row-checkbox:checked");
          const checkedBoxes2 = allRows.find(".vehicle-row-checkbox:checked");
          const selectedCount = checkedBoxes.length + checkedBoxes2.length;
          
          allRows.removeClass("cms-row-selected");
          checkedBoxes.each(function () {
            $(this).closest("tr").addClass("cms-row-selected");
          });
           checkedBoxes2.each(function () {
            $(this).closest("tr").addClass("cms-row-selected");
          });

          if (bulkActionBar.length && newUserBtn.length) {
            if (selectedCount > 0) {
              bulkActionBar.addClass("is-visible");
              newUserBtn.addClass("d-none");
            } else {
              bulkActionBar.removeClass("is-visible");
              newUserBtn.removeClass("d-none");
            }
          }
        }

        function getRoleBadge(roleName) {
          if (roleName === "Super Admin") {
            return '<div class="blue-badge"><span class="blue-badge-icon"><img src="../../assets/images/user/super-admin-light.svg" alt="super admin"></span>Super Admin</div>';
          }
          if (roleName === "Office Manager") {
            return '<div class="violet-badge"><span class="violet-badge-icon">O</span>Office Manager</div>';
          }
          return '<div class="orange-badge"><span class="orange-badge-icon">A</span>Account Manager</div>';
        }

        function getRoleSelect(roleName) {
          const roles = ["Super Admin", "Office Manager", "Account Manager"];
          const options = roles
            .map(function (role) {
              const selected = role === roleName ? " selected" : "";
              return '<option value="' + role + '"' + selected + ">" + role + "</option>";
            })
            .join("");
          return '<select class="form-select form-select-sm cms-role-select">' + options + "</select>";
        }

        function detectRoleFromCell($roleCell) {
          if ($roleCell.find(".blue-badge").length) return "Super Admin";
          if ($roleCell.find(".violet-badge").length) return "Office Manager";
          if ($roleCell.find(".orange-badge").length) return "Account Manager";
          return "Office Manager";
        }

        function syncRoleActionButtons() {
          tableEl.find("tbody td:last-child .btn").each(function () {
              const $btn = $(this);
            if (!$btn.hasClass("btn-green")) {
              $btn.attr("data-role-mode", "edit").text("Edit Role");
            }
          });
        }

        selectAllUsers.on("change", function () {
          const isChecked = $(this).is(":checked");
          table
            .rows({ page: "current" })
            .nodes()
            .to$()
            .find(".row-checkbox, .vehicle-row-checkbox")
            .prop("checked", isChecked);
          syncSelectAllState();
          updateBulkSelectionUI();
        });

        tableEl.on("change", ".row-checkbox, .vehicle-row-checkbox", function () {
          syncSelectAllState();
          updateBulkSelectionUI();
        });

        $(document).on("click", ".cms-role-filter", function () {
          const role = $(this).data("role");
          table.column(3).search(role || "", false, false).draw();
        });

        tableEl.on("click", "tbody td:last-child .btn", function () {
          const $btn = $(this);
          const $row = $btn.closest("tr");
          const $roleCell = $row.children("td").eq(3);
          const mode = $btn.attr("data-role-mode") || "edit";

          if (mode === "edit") {
            const currentRole = detectRoleFromCell($roleCell);
            $roleCell.html(getRoleSelect(currentRole));
            $btn
              .removeClass("btn-view")
              .addClass("btn-green")
              .attr("data-role-mode", "save")
              .text("Save Changes");
            return;
          }

          const selectedRole = $roleCell.find(".cms-role-select").val() || "Office Manager";
          $roleCell.html(getRoleBadge(selectedRole));
          $btn
            .removeClass("btn-green")
            .addClass("btn-view")
            .attr("data-role-mode", "edit")
            .text("Edit Role");
        });

        $(document).on("click", ".cms-sort-option", function () {
          $(".cms-sort-option")
            .removeClass("is-selected")
            .find(".form-check-input")
            .prop("checked", false);
          $(this)
            .addClass("is-selected")
            .find(".form-check-input")
            .prop("checked", true);

          const sortValue = ($(this).data("sort") || "").split("-");
          if (sortValue.length === 2) {
            table.order([parseInt(sortValue[0], 10), sortValue[1]]).draw();
          }
        });

        if (refreshBtn.length) {
          refreshBtn.on("click", function () {
            selectAllUsers.prop("checked", false).prop("indeterminate", false);
            table
              .rows()
              .nodes()
              .to$()
              .find(".row-checkbox, .vehicle-row-checkbox")
              .prop("checked", false);
            table.rows().nodes().to$().removeClass("cms-row-selected");
            updateBulkSelectionUI();
          });
        }

        table.on("draw", function () {
          syncSelectAllState();
          updateBulkSelectionUI();
          syncRoleActionButtons();
        });

        syncSelectAllState();
        updateBulkSelectionUI();
        syncRoleActionButtons();
      },
    });
  }

  function initLeadCenterTables() {
    const leadConfigs = [
      {
        tableId: "cmsUserAccessTable",
        searchInputId: "cmsSearchInput",
        countId: "cmsAccountCount",
        refreshId: "cmsRefreshBtn",
      },
      {
        tableId: "cmsUserAccessTableMyLeads",
        searchInputId: "cmsSearchInputMyLeads",
        countId: "cmsAccountCountMyLeads",
      },
      {
        tableId: "cmsUserAccessTableAllInProgress",
        searchInputId: "cmsSearchInputAllInProgress",
        countId: "cmsAccountCountAllInProgress",
      },
      {
        tableId: "cmsUserAccessTableCompleted",
        searchInputId: "cmsSearchInputCompleted",
        countId: "cmsAccountCountCompleted",
      },
    ];

    leadConfigs.forEach(function (cfg) {
      initBasicManagedTables({
        tableId: cfg.tableId,
        searchInputId: cfg.searchInputId,
        countId: cfg.countId,
        refreshId: cfg.refreshId,
        defaultSearchBy: "all",
        defaultSortColumn: 0,
        defaultSortDir: "asc",
        orderDisabledTargets: [-1],
      });
    });
  }

  function initVehicleDraftTables() {
    const vehicleDraftTables = $(".vehicle-drafts-table-js");
    if (!vehicleDraftTables.length) return;

    const vehicleTableMap = {};
    const vehiclePaneMeta = {};

    vehicleDraftTables.each(function () {
      const tableEl = $(this);
      const pane = tableEl.closest(".tab-pane");
      const paneId = pane.attr("id");
      if (!paneId || $.fn.dataTable.isDataTable(tableEl[0])) return;
      const isCancelledTransactionsPane = paneId === "cancelled-transactions-pane";
      const scrollModeContainer = tableEl.closest(".table-scroll-mode");
      const useScrollMode = scrollModeContainer.length > 0;
      const scrollHeight = tableEl.data("scrollHeight") || scrollModeContainer.data("scrollHeight") || "420px";
      const parentPaneWithUi = pane
        .parents(".tab-pane")
        .filter(function () {
          const $p = $(this);
          return $p.find(".top-controls, .cms-bulk-action-bar").length > 0;
        })
        .first();
      const uiScope = parentPaneWithUi.length ? parentPaneWithUi : pane;

      const nonSortableTargets = tableEl
        .find("thead th")
        .map(function (i) {
          const th = $(this);
          const label = (th.text() || "").trim().toLowerCase();
          const hasSelectAll = th.find(".vehicle-select-all").length > 0;
          const isActionsCol = label === "actions";
          return th.hasClass("no-sort") || hasSelectAll || isActionsCol ? i : null;
        })
        .get();

      const table = tableEl.DataTable({
        paging: !useScrollMode,
        searching: true,
        ordering: true,
        info: false,
        lengthChange: false,
        pageLength: 10,
        pagingType: "numbers",
        autoWidth: false,
        dom: useScrollMode
          ? "<'row dt-row'<'col-sm-12'tr>>"
          : "<'row dt-row'<'col-sm-12'tr>><'row mt-3 dt-pagination-row'<'col-sm-12 d-flex justify-content-center'p>>",
        scrollY: useScrollMode ? scrollHeight : "",
        scrollCollapse: useScrollMode,
        columnDefs: [{ orderable: false, targets: nonSortableTargets }],
      });

      vehicleTableMap[paneId] = table;
      vehiclePaneMeta[paneId] = {
        table: table,
        pane: pane,
        uiScope: uiScope,
      };

      function syncScrollTableWidths() {
        if (!useScrollMode) return;
        table.columns.adjust();
        const wrapper = tableEl.closest(".dataTables_wrapper");
        if (!wrapper.length) return;
        wrapper.find(".dataTables_scrollHeadInner").css("width", "100%");
        wrapper.find(".dataTables_scrollHeadInner table").css("width", "100%");
        wrapper.find(".dataTables_scrollBody table").css("width", "100%");
      }

      function bindScrollHeaderSorting() {
        if (!useScrollMode) return;
        const wrapper = tableEl.closest(".dataTables_wrapper");
        if (!wrapper.length) return;

        wrapper
          .find(".dataTables_scrollHead th")
          .off(".vehicleHeaderSort")
          .off("click.DT")
          .off("keypress.DT")
          .each(function () {
            const th = $(this);
            const columnIndex = th.index();
            if (nonSortableTargets.includes(columnIndex)) return;
            table.order.listener(this, columnIndex);
          });
      }

      function updatePaneCount() {
        if (!pane.is(":visible")) return;
        uiScope
          .find(".vehicle-account-count")
          .first()
          .text(table.rows({ search: "applied" }).count());
      }

      function syncPaneSelectAllState() {
        const currentRows = table.rows({ search: "applied" }).nodes().to$();
        const boxes = currentRows.find(".vehicle-row-checkbox");
        const checkedCount = boxes.filter(":checked").length;
        const selectAll = pane.find(".vehicle-select-all");

        selectAll.prop("checked", boxes.length > 0 && checkedCount === boxes.length);
        selectAll.prop("indeterminate", checkedCount > 0 && checkedCount < boxes.length);
      }

      function updateSelectedRowsHighlight() {
        const allRows = tableEl.find("tbody tr");
        const checkedBoxes = allRows.find(".vehicle-row-checkbox:checked");

        allRows.removeClass("cms-row-selected");
        checkedBoxes.each(function () {
          $(this).closest("tr").addClass("cms-row-selected");
        });
      }

      function updateTopControlsVisibility() {
        const currentRows = table.rows({ search: "applied" }).nodes().to$();
        const boxes = currentRows.find(".vehicle-row-checkbox");
        const checkedCount = boxes.filter(":checked").length;
        const anySelected = checkedCount > 0;

        uiScope.find(".top-controls").toggleClass("d-none", anySelected);
      }

      function updateBulkActionBar() {
        const bulkActionBars = uiScope.find(".cms-bulk-action-bar");
        if (!bulkActionBars.length) return;

        const selectedCount = table
          .rows()
          .nodes()
          .to$()
          .find(".vehicle-row-checkbox:checked").length;

        bulkActionBars.toggleClass("is-visible", selectedCount > 0);
        bulkActionBars.find("small").text(selectedCount + " Selected");
      }

      function disableCancelledPaneCheckboxes() {
        if (!isCancelledTransactionsPane) return;
        pane
          .find(".vehicle-select-all, .vehicle-row-checkbox")
          .prop("checked", false)
          .prop("disabled", true);
      }

      const searchNamespace =
        ".vehicleSearch" + paneId.replace(/[^a-zA-Z0-9_-]/g, "");
      const searchInput = uiScope.find(".vehicle-search-input-js").first();
      if (searchInput.length) {
        searchInput.off("input" + searchNamespace).on("input" + searchNamespace, function () {
          table.search($(this).val() || "").draw();
        });
      }

      // Prevent checkbox clicks from bubbling to sortable headers/cells.
      tableEl.on("click", ".vehicle-select-all, .vehicle-row-checkbox", function (e) {
        e.stopPropagation();
      });

      pane.on("change", ".vehicle-select-all", function () {
        const isChecked = $(this).is(":checked");
        table
          .rows({ search: "applied" })
          .nodes()
          .to$()
          .find(".vehicle-row-checkbox")
          .prop("checked", isChecked);
        syncPaneSelectAllState();
        updateSelectedRowsHighlight();
        updateTopControlsVisibility();
        updateBulkActionBar();
      });

      pane.on("change click", ".vehicle-row-checkbox", function () {
        $(this).closest("tr").toggleClass("cms-row-selected", $(this).is(":checked"));
        syncPaneSelectAllState();
        updateSelectedRowsHighlight();
        updateTopControlsVisibility();
        updateBulkActionBar();
      });

      const sortOptionSelector = ".vehicle-sort-option, .cms-sort-option";
      const sortNamespace = ".vehicleSort" + paneId.replace(/[^a-zA-Z0-9_-]/g, "");
      uiScope
        .find(sortOptionSelector)
        .off("click" + sortNamespace)
        .on("click" + sortNamespace, function () {
          uiScope
            .find(sortOptionSelector)
            .removeClass("is-selected")
            .find(".form-check-input")
            .prop("checked", false);

          $(this)
            .addClass("is-selected")
            .find(".form-check-input")
            .prop("checked", true);

          const sortValue = ($(this).data("sort") || "").split("-");
          if (sortValue.length === 2) {
            table.order([parseInt(sortValue[0], 10), sortValue[1]]).draw();
          }
        });

      table.on("draw", function () {
        updatePaneCount();
        syncPaneSelectAllState();
        updateSelectedRowsHighlight();
        updateTopControlsVisibility();
        updateBulkActionBar();
        disableCancelledPaneCheckboxes();
        syncScrollTableWidths();
        bindScrollHeaderSorting();
      });

      updatePaneCount();
      syncPaneSelectAllState();
      updateSelectedRowsHighlight();
      updateTopControlsVisibility();
      updateBulkActionBar();
      disableCancelledPaneCheckboxes();
      syncScrollTableWidths();
      bindScrollHeaderSorting();
      setTimeout(syncScrollTableWidths, 0);
      setTimeout(syncScrollTableWidths, 60);
      setTimeout(bindScrollHeaderSorting, 0);
      setTimeout(bindScrollHeaderSorting, 60);
    });

    $(document)
      .off("click.vehicleFilterToggle")
      .on("click.vehicleFilterToggle", ".vehicle-filter-toggle-btn", function () {
        const currentPane = $(this).closest(".tab-pane");
        if (!currentPane.length) return;

        const filtersWrap = currentPane.find(".vehicle-filters-wrap").first();
        if (!filtersWrap.length) return;

        const willHide = !filtersWrap.hasClass("d-none");
        filtersWrap.toggleClass("d-none", willHide);
        $(this).text(willHide ? "Filter" : "Close Filter");
      });

      $('button[data-bs-toggle="tab"]').on("shown.bs.tab", function (e) {
      const targetPaneId = $(e.target).attr("data-bs-target");
      if (!targetPaneId) return;
      const cleanPaneId = targetPaneId.replace("#", "");
      if (vehicleTableMap[cleanPaneId]) {
        const tableApi = vehicleTableMap[cleanPaneId];
        tableApi.columns.adjust();
        setTimeout(function () {
          tableApi.columns.adjust();
        }, 60);
      }

      if (vehiclePaneMeta[cleanPaneId]) {
        const meta = vehiclePaneMeta[cleanPaneId];
        meta.uiScope
          .find(".vehicle-account-count")
          .first()
          .text(meta.table.rows({ search: "applied" }).count());
      }
    });
  }

  function initRequestsDualTabGroups() {
    const primaryTabList = $("#pending-complete-tabs-primary");
    const secondaryTabList = $("#pending-complete-tabs-secondary");
    const primaryContent = $("#accountsTabsContent");
    const secondaryContent = $("#accountsTabsContentSecondary");

    if (
      !primaryTabList.length ||
      !secondaryTabList.length ||
      !primaryContent.length ||
      !secondaryContent.length
    ) {
      return;
    }

    function setActiveGroup(group) {
      const showPrimary = group === "primary";
      primaryContent.toggleClass("d-none", !showPrimary);
      secondaryContent.toggleClass("d-none", showPrimary);
    }

    // Default state: show received-request table block.
    setActiveGroup("primary");

    primaryTabList
      .find('button[data-bs-toggle="tab"]')
      .on("click show.bs.tab", function () {
        setActiveGroup("primary");
      });

    secondaryTabList
      .find('button[data-bs-toggle="tab"]')
      .on("click show.bs.tab", function () {
        setActiveGroup("secondary");
      });
  }

  $(function () {
    keepSidebarPageActive();
  });

  $(document).ready(function () {
    initDashboardTable();
    initCmsUserAccessTable();
    initLeadCenterTables();
    initVehicleDraftTables();
    initRequestsDualTabGroups();

    // Fix DataTables header widths when initialized inside hidden Bootstrap tabs.
    $('button[data-bs-toggle="tab"]').on("shown.bs.tab", function () {
      if (!$.fn.dataTable) return;

      const adjustVisibleTables = function () {
        $.fn.dataTable.tables({ visible: true, api: true }).columns.adjust();
        $(".table-scroll-mode .dataTables_wrapper").each(function () {
          const wrapper = $(this);
          wrapper.find(".dataTables_scrollHeadInner").css("width", "100%");
          wrapper.find(".dataTables_scrollHeadInner table").css("width", "100%");
          wrapper.find(".dataTables_scrollBody table").css("width", "100%");
        });
      };

      adjustVisibleTables();
      setTimeout(adjustVisibleTables, 60);
    });
  });
})(jQuery);
