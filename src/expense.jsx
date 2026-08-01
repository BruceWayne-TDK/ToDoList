import { useEffect, useState } from "react";

function ExpenseTracker() {

    const [expenses, setExpenses] = useState(() => { 
        const savedExpenses = localStorage.getItem("expenses");

        return savedExpenses ? JSON.parse(savedExpenses) : [];
    });

    useEffect(() => { 
        localStorage.setItem("expenses", JSON.stringify(expenses));
    }, [expenses]);

     const [newTitle, setNewTitle] = useState("");
     const [newAmount, setNewAmount] = useState();
     const [newType, setNewType] = useState();

     const totalIncome = expenses.filter(expense => expense.type === "income")
                                .reduce((sum, expense) => sum + expense.amount, 0);
     const totalExpense = expenses.filter(expense => expense.type === "expense")
                                .reduce((sum,expense) => sum + expense.amount, 0)
     const balance = totalIncome - totalExpense;
     

function addExpense(){ 
       const expense = { 
        title : newTitle,
        amount: Number(newAmount),
        type : newType
     };

     setExpenses(e => [expense, ...e]);

     setNewTitle("");
     setNewAmount("");
     

    }
    function deleteExpense(index){
        const updatedExpense = expenses.filter((_,i) => i !== index);
        setExpenses(updatedExpense)
    }


  





return (
<div className="app">

    <aside className="sidebar">
        <h2>Expense Tracker</h2>

        <div className="navItem active">
            Dashboard
        </div>

        <div className="navItem">
            Transactions
        </div>

        <div className="navItem">
            Reports
        </div>

        <div className="navItem">
            Settings
        </div>
    </aside>

    <main className="content">

        <h1 className="pageTitle">
            Expense Tracker
        </h1>

        <div className="dashboardM">

            <div className="card balanceCard">
                <h2>Balance</h2>
                <p>${balance}</p>
            </div>

            <div className="card expenseCard">
                <h3>Total Expense</h3>
                <p>${totalExpense}</p>
            </div>

            <div className="card incomeCard">
                <h3>Total Income</h3>
                <p>${totalIncome}</p>
            </div>

        </div>

        <div className="dashboardS">

            <h4>Recent Transactions</h4>

            <ol>

                {expenses.map((expense, index) => (

                    <li
                        key={index}
                        className={expense.type}
                    >

                        <span>

                            {expense.title} :

                            {expense.type === "income"
                                ? ` +$${expense.amount}`
                                : ` -$${expense.amount}`}

                        </span>

                        <button
                            onClick={() => deleteExpense(index)}
                        >
                            ✖
                        </button>

                    </li>

                ))}

            </ol>

        </div>

        <div className="addExpenseWindow">

            <h3>Add Transaction</h3>

            <div className="radioGroup">

                <label>
                    <input
                        type="radio"
                        value="income"
                        name="type"
                        onChange={(e) =>
                            setNewType(e.target.value)
                        }
                    />
                    Income
                </label>

                <label>
                    <input
                        type="radio"
                        value="expense"
                        name="type"
                        onChange={(e) =>
                            setNewType(e.target.value)
                        }
                    />
                    Expense
                </label>

            </div>

            <input
                className="expenseName"
                placeholder="Transaction Name"
                value={newTitle}
                onChange={(e) =>
                    setNewTitle(e.target.value)
                }
            />

            <input
                type="number"
                className="amount"
                placeholder="Amount ($)"
                value={newAmount}
                onChange={(e) =>
                    setNewAmount(e.target.value)
                }
            />

            <button
                className="update"
                onClick={addExpense}
            >
                Add Transaction
            </button>

        </div>

    </main>

</div>
);
}

export default ExpenseTracker