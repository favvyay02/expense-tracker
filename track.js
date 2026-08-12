/* =========================================
   EXPENSE TRACKER
   INCOME + EXPENSE SYSTEM
========================================= */


/* =========================================
   ELEMENTS
========================================= */

const sidebar =
    document.getElementById("sidebar");

const sidebarToggle =
    document.getElementById("sidebarToggle");

const closeSidebar =
    document.getElementById("closeSidebar");

const sidebarBackdrop =
    document.getElementById("sidebarBackdrop");

const sidebarItems =
    document.querySelectorAll(".sidebar-item");

const sections =
    document.querySelectorAll(".content-section");

const pageTitle =
    document.getElementById("pageTitle");


/* =========================================
   EXPENSE ELEMENTS
========================================= */

const expenseForm =
    document.getElementById("expenseForm");

const descriptionInput =
    document.getElementById("description");

const amountInput =
    document.getElementById("amount");

const categoryInput =
    document.getElementById("category");

const dateInput =
    document.getElementById("date");


/* =========================================
   INCOME ELEMENTS
========================================= */

const incomeForm =
    document.getElementById("incomeForm");

const incomeDescriptionInput =
    document.getElementById("incomeDescription");

const incomeAmountInput =
    document.getElementById("incomeAmount");

const incomeCategoryInput =
    document.getElementById("incomeCategory");

const incomeDateInput =
    document.getElementById("incomeDate");


/* =========================================
   DASHBOARD ELEMENTS
========================================= */

const balance =
    document.getElementById("balance");

const totalExpense =
    document.getElementById("totalExpense");

const totalIncome =
    document.getElementById("totalIncome");

const reportTotal =
    document.getElementById("reportTotal");

const transactionList =
    document.getElementById("transactionList");

const allExpenses =
    document.getElementById("allExpenses");

const focusAdd =
    document.getElementById("focusAdd");

const balanceToggle =
    document.getElementById("balanceToggle");


/* =========================================
   TRANSACTION STORAGE
========================================= */

/*
    Everything is now stored together.

    Example income:

    {
        id: 123,
        type: "income",
        description: "Salary",
        amount: 100000,
        category: "Salary",
        date: "2026-08-12"
    }

    Example expense:

    {
        id: 456,
        type: "expense",
        description: "Food",
        amount: 5000,
        category: "Food",
        date: "2026-08-12"
    }
*/

let transactions =
    JSON.parse(
        localStorage.getItem("transactions")
    ) || [];


/* =========================================
   OLD EXPENSE DATA MIGRATION
========================================= */

/*
    If you already used the previous version,
    your old expenses are stored under
    "expenses".

    This converts them into transactions
    automatically.
*/

const oldExpenses =
    JSON.parse(
        localStorage.getItem("expenses")
    ) || [];


if (
    transactions.length === 0 &&
    oldExpenses.length > 0
) {

    transactions =
        oldExpenses.map(function(expense) {

            return {

                id: expense.id,

                type: "expense",

                description:
                    expense.description,

                amount:
                    Number(expense.amount),

                category:
                    expense.category,

                date:
                    expense.date

            };

        });


    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );

}


/* =========================================
   BALANCE VISIBILITY
========================================= */

let balanceVisible = true;


/* =========================================
   SIDEBAR
========================================= */

function openSidebar() {

    if (!sidebar) {
        return;
    }

    sidebar.classList.add("open");

    if (sidebarBackdrop) {

        sidebarBackdrop.classList.add("show");

    }

}


function closeSidebarMenu() {

    if (!sidebar) {
        return;
    }

    sidebar.classList.remove("open");

    if (sidebarBackdrop) {

        sidebarBackdrop.classList.remove("show");

    }

}


/* =========================================
   SIDEBAR EVENTS
========================================= */

if (sidebarToggle) {

    sidebarToggle.addEventListener(
        "click",
        openSidebar
    );

}


if (closeSidebar) {

    closeSidebar.addEventListener(
        "click",
        closeSidebarMenu
    );

}


if (sidebarBackdrop) {

    sidebarBackdrop.addEventListener(
        "click",
        closeSidebarMenu
    );

}


/* =========================================
   NAVIGATION
========================================= */

function showSection(sectionId) {

    /*
        Remove active state
        from all sidebar items
    */

    sidebarItems.forEach(function(item) {

        item.classList.remove("active");

    });


    /*
        Find selected navigation item
    */

    const activeItem =
        document.querySelector(
            '[data-section="' +
            sectionId +
            '"]'
        );


    /*
        Activate selected item
    */

    if (activeItem) {

        activeItem.classList.add("active");

    }


    /*
        Hide every section
    */

    sections.forEach(function(section) {

        section.classList.remove(
            "active-section"
        );

    });


    /*
        Show selected section
    */

    const selectedSection =
        document.getElementById(sectionId);


    if (selectedSection) {

        selectedSection.classList.add(
            "active-section"
        );

    }


    /*
        Page titles
    */

    const titles = {

        dashboard: "Dashboard",

        expenses: "Expenses",

        "add-expense": "Add Expense",

        "add-income": "Add Income",

        reports: "Reports",

        profile: "Profile",

        settings: "Settings"

    };


    if (pageTitle) {

        pageTitle.textContent =
            titles[sectionId] ||
            "Dashboard";

    }


    /*
        Close sidebar after navigation
    */

    closeSidebarMenu();

}


/* =========================================
   SIDEBAR NAVIGATION
========================================= */

sidebarItems.forEach(function(item) {

    item.addEventListener(
        "click",
        function() {

            /*
                Logout
            */

            if (this.id === "logoutBtn") {

                window.location.href =
                    "index.html";

                return;

            }


            const sectionId =
                this.dataset.section;


            if (sectionId) {

                showSection(sectionId);

            }

        }
    );

});


/* =========================================
   QUICK NAVIGATION
========================================= */

document
    .querySelectorAll("[data-target]")
    .forEach(function(button) {

        button.addEventListener(
            "click",
            function() {

                const target =
                    this.dataset.target;


                if (target) {

                    showSection(target);

                }

            }
        );

    });


/* =========================================
   ADD EXPENSE
========================================= */

if (expenseForm) {

    expenseForm.addEventListener(
        "submit",
        function(event) {

            event.preventDefault();


            const description =
                descriptionInput.value.trim();


            const amount =
                Number(
                    amountInput.value
                );


            const category =
                categoryInput.value;


            const date =
                dateInput.value;


            /*
                Validation
            */

            if (
                description === "" ||
                amount <= 0 ||
                category === "" ||
                date === ""
            ) {

                alert(
                    "Please fill in all expense fields."
                );

                return;

            }


            /*
                Create expense
            */

            const expense = {

                id: Date.now(),

                type: "expense",

                description:
                    description,

                amount:
                    amount,

                category:
                    category,

                date:
                    date

            };


            /*
                Add transaction
            */

            transactions.unshift(
                expense
            );


            /*
                Save
            */

            saveTransactions();


            /*
                Reset form
            */

            expenseForm.reset();


            setToday();


            /*
                Update dashboard
            */

            updateTracker();


            /*
                Return dashboard
            */

            showSection(
                "dashboard"
            );

        }
    );

}


/* =========================================
   ADD INCOME
========================================= */

if (incomeForm) {

    incomeForm.addEventListener(
        "submit",
        function(event) {

            event.preventDefault();


            const description =
                incomeDescriptionInput.value.trim();


            const amount =
                Number(
                    incomeAmountInput.value
                );


            const category =
                incomeCategoryInput.value;


            const date =
                incomeDateInput.value;


            /*
                Validation
            */

            if (
                description === "" ||
                amount <= 0 ||
                category === "" ||
                date === ""
            ) {

                alert(
                    "Please fill in all income fields."
                );

                return;

            }


            /*
                Create income
            */

            const income = {

                id: Date.now(),

                type: "income",

                description:
                    description,

                amount:
                    amount,

                category:
                    category,

                date:
                    date

            };


            /*
                Add transaction
            */

            transactions.unshift(
                income
            );


            /*
                Save
            */

            saveTransactions();


            /*
                Reset form
            */

            incomeForm.reset();


            setIncomeDate();


            /*
                Update dashboard
            */

            updateTracker();


            /*
                Return dashboard
            */

            showSection(
                "dashboard"
            );

        }
    );

}


/* =========================================
   SAVE TRANSACTIONS
========================================= */

function saveTransactions() {

    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );

}


/* =========================================
   UPDATE EVERYTHING
========================================= */

function updateTracker() {

    updateTotals();

    renderRecentTransactions();

    renderAllTransactions();

    updateReport();

}


/* =========================================
   CALCULATE TOTALS
========================================= */

function calculateTotals() {

    let incomeTotal = 0;

    let expenseTotal = 0;


    transactions.forEach(
        function(transaction) {

            const amount =
                Number(
                    transaction.amount
                );


            if (
                transaction.type ===
                "income"
            ) {

                incomeTotal += amount;

            }


            if (
                transaction.type ===
                "expense"
            ) {

                expenseTotal += amount;

            }

        }
    );


    return {

        income:
            incomeTotal,

        expenses:
            expenseTotal,

        balance:
            incomeTotal -
            expenseTotal

    };

}


/* =========================================
   UPDATE DASHBOARD TOTALS
========================================= */

function updateTotals() {

    const totals =
        calculateTotals();


    /*
        Total income
    */

    if (totalIncome) {

        totalIncome.textContent =
            formatCurrency(
                totals.income
            );

    }


    /*
        Total expenses
    */

    if (totalExpense) {

        totalExpense.textContent =
            formatCurrency(
                totals.expenses
            );

    }


    /*
        Available balance
    */

    if (
        balance &&
        balanceVisible
    ) {

        balance.textContent =
            formatCurrency(
                totals.balance
            );

    }

}


/* =========================================
   RECENT TRANSACTIONS
========================================= */

function renderRecentTransactions() {

    if (!transactionList) {
        return;
    }


    /*
        Nothing available
    */

    if (transactions.length === 0) {

        transactionList.innerHTML = `

            <div class="empty-state">

                <i class="fa-solid fa-receipt"></i>

                <p>
                    No transactions yet
                </p>

                <small>
                    Add income or an expense
                    to get started.
                </small>

            </div>

        `;

        return;

    }


    /*
        Latest five transactions
    */

    const recent =
        transactions.slice(0, 5);


    transactionList.innerHTML =
        recent
            .map(function(transaction) {

                return createTransaction(
                    transaction
                );

            })
            .join("");

}


/* =========================================
   ALL TRANSACTIONS
========================================= */

function renderAllTransactions(
    transactionArray = transactions
) {

    if (!allExpenses) {
        return;
    }


    /*
        Nothing available
    */

    if (
        transactionArray.length === 0
    ) {

        allExpenses.innerHTML = `

            <div class="empty-state">

                <i class="fa-solid fa-wallet"></i>

                <p>
                    No transactions found
                </p>

                <small>
                    Your income and expenses
                    will appear here.
                </small>

            </div>

        `;

        return;

    }


    /*
        Display transactions
    */

    allExpenses.innerHTML =
        transactionArray
            .map(function(transaction) {

                return createTransaction(
                    transaction
                );

            })
            .join("");

}


/* =========================================
   CREATE TRANSACTION HTML
========================================= */

function createTransaction(
    transaction
) {

    const isIncome =
        transaction.type === "income";


    const typeClass =
        isIncome
            ? "income"
            : "expense";


    const icon =
        isIncome
            ? "fa-arrow-down"
            : "fa-arrow-up";


    const sign =
        isIncome
            ? "+"
            : "-";


    const typeName =
        isIncome
            ? "Income"
            : "Expense";


    return `

        <div
            class="transaction ${typeClass}"
        >

            <div
                class="transaction-icon ${typeClass}"
            >

                <i
                    class="fa-solid ${icon}"
                ></i>

            </div>


            <div
                class="transaction-info"
            >

                <h4>
                    ${escapeHTML(
                        transaction.description
                    )}
                </h4>


                <p>

                    ${escapeHTML(
                        transaction.category
                    )}

                    •

                    ${formatDate(
                        transaction.date
                    )}

                </p>

            </div>


            <div
                class="transaction-amount ${typeClass}"
            >

                ${sign}${formatCurrency(
                    transaction.amount
                )}

            </div>


            <button
                class="delete-btn"
                data-delete="${transaction.id}"
                title="Delete ${typeName}"
                type="button"
            >

                <i
                    class="fa-solid fa-trash"
                ></i>

            </button>

        </div>

    `;

}


/* =========================================
   DELETE TRANSACTION
========================================= */

document.addEventListener(
    "click",
    function(event) {

        const deleteButton =
            event.target.closest(
                "[data-delete]"
            );


        if (!deleteButton) {
            return;
        }


        const id =
            Number(
                deleteButton.dataset.delete
            );


        const transaction =
            transactions.find(
                function(item) {

                    return item.id === id;

                }
            );


        if (!transaction) {
            return;
        }


        /*
            Confirm deletion
        */

        const confirmed =
            confirm(
                "Delete this " +
                transaction.type +
                "?"
            );


        if (!confirmed) {
            return;
        }


        /*
            Remove transaction
        */

        transactions =
            transactions.filter(
                function(item) {

                    return item.id !== id;

                }
            );


        /*
            Save and refresh
        */

        saveTransactions();

        updateTracker();

    }
);


/* =========================================
   CATEGORY FILTER
========================================= */

const filterButtons =
    document.querySelectorAll(".filter");


filterButtons.forEach(
    function(button) {

        button.addEventListener(
            "click",
            function() {

                /*
                    Remove active
                */

                filterButtons.forEach(
                    function(btn) {

                        btn.classList.remove(
                            "active"
                        );

                    }
                );


                /*
                    Activate current
                */

                this.classList.add(
                    "active"
                );


                const category =
                    this.textContent.trim();


                /*
                    All
                */

                if (
                    category === "All"
                ) {

                    renderAllTransactions();

                    return;

                }


                /*
                    Filter by category
                */

                const filtered =
                    transactions.filter(
                        function(transaction) {

                            return (
                                transaction.category ===
                                category
                            );

                        }
                    );


                /*
                    Display filtered
                */

                renderAllTransactions(
                    filtered
                );

            }
        );

    }
);


/* =========================================
   BALANCE VISIBILITY
========================================= */

if (balanceToggle) {

    balanceToggle.addEventListener(
        "click",
        function() {

            balanceVisible =
                !balanceVisible;


            if (balanceVisible) {

                /*
                    Show balance
                */

                updateTotals();


                balanceToggle.innerHTML =
                    '<i class="fa-solid fa-eye"></i>';

            }
            else {

                /*
                    Hide balance
                */

                if (balance) {

                    balance.textContent =
                        "₦••••••";

                }


                balanceToggle.innerHTML =
                    '<i class="fa-solid fa-eye-slash"></i>';

            }

        }
    );

}


/* =========================================
   QUICK ADD EXPENSE
========================================= */

if (focusAdd) {

    focusAdd.addEventListener(
        "click",
        function() {

            showSection(
                "add-expense"
            );


            setTimeout(
                function() {

                    if (
                        descriptionInput
                    ) {

                        descriptionInput.focus();

                    }

                },
                200
            );

        }
    );

}


/* =========================================
   TODAY'S DATE
========================================= */

function getToday() {

    const now =
        new Date();


    const year =
        now.getFullYear();


    const month =
        String(
            now.getMonth() + 1
        ).padStart(2, "0");


    const day =
        String(
            now.getDate()
        ).padStart(2, "0");


    return (
        year +
        "-" +
        month +
        "-" +
        day
    );

}


/* =========================================
   SET EXPENSE DATE
========================================= */

function setToday() {

    if (dateInput) {

        dateInput.value =
            getToday();

    }

}


/* =========================================
   SET INCOME DATE
========================================= */

function setIncomeDate() {

    if (incomeDateInput) {

        incomeDateInput.value =
            getToday();

    }

}


/* =========================================
   CURRENCY FORMAT
========================================= */

function formatCurrency(amount) {

    return new Intl.NumberFormat(
        "en-NG",
        {
            style: "currency",
            currency: "NGN"
        }
    ).format(amount);

}


/* =========================================
   DATE FORMAT
========================================= */

function formatDate(date) {

    if (!date) {
        return "";
    }


    return new Date(
        date + "T00:00:00"
    ).toLocaleDateString(
        "en-NG",
        {
            day: "numeric",
            month: "short",
            year: "numeric"
        }
    );

}


/* =========================================
   HTML SECURITY
========================================= */

function escapeHTML(value) {

    return String(value)
        .replace(
            /&/g,
            "&amp;"
        )
        .replace(
            /</g,
            "&lt;"
        )
        .replace(
            />/g,
            "&gt;"
        )
        .replace(
            /"/g,
            "&quot;"
        )
        .replace(
            /'/g,
            "&#039;"
        );

}


/* =========================================
   REPORTS
========================================= */

function updateReport() {

    if (!reportTotal) {
        return;
    }


    const totals =
        calculateTotals();


    /*
        Report currently displays
        total expenses.
    */

    reportTotal.textContent =
        formatCurrency(
            totals.expenses
        );

}


/* =========================================
   START APPLICATION
========================================= */

setToday();

setIncomeDate();

updateTracker();

showSection(
    "dashboard"
);