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
  // to keep the current page active
  $(function () {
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
  });
})(jQuery);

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


