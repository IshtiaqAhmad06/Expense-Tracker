import { useState } from "react";
import ExpenseForm from "./assets/Expensive/ExpensiveForm"
import ExpenseList from "./assets/Expensive/ExpensiveList";

function App() {
  const [expenses, setExpenses] = useState([]);

  // Add Expense
  const addExpense = (expense) => {
    setExpenses([...expenses, expense]);
  };

  // Delete Expense
  const deleteExpense = (id) => {
    const filtered = expenses.filter((item) => item.id !== id);
    setExpenses(filtered);
  };

  // Total Calculation
  const total = expenses.reduce((sum, item) => {
    return sum + item.amount;
  }, 0);

  return (
    <div style={styles.container}>
      
      <h1>Expense Tracker</h1>

      {/* Expense Form */}
      <ExpenseForm addExpense={addExpense} />

      {/* Total */}
      <h2>Total Expense: Rs {total}</h2>

      {/* Expense List */}
      <ExpenseList
        expenses={expenses}
        deleteExpense={deleteExpense}
      />

    </div>
  );
}

export default App;

// Simple Styling
const styles = {
  container: {
    textAlign: "center",
    fontFamily: "Arial",
    padding: "20px",
    background: "#f5f5f5",
    minHeight: "100vh",
  },
};