import ExpenseItem from "./ExpensiveItems";

function ExpensiveList({ expenses, deleteExpense }) {
  return (
    <div style={styles.container}>
      
      <h2>Expense List</h2>

      {expenses.length === 0 ? (
        <p style={styles.empty}>No expenses added yet</p>
      ) : (
        expenses.map((expense) => (
          <ExpenseItem
            key={expense.id}
            expense={expense}
            deleteExpense={deleteExpense}
          />
        ))
      )}

    </div>
  );
}

export default ExpensiveList;

const styles = {
  container: {
    background: "#fff",
    padding: "20px",
    borderRadius: "10px",
    width: "300px",
    boxShadow: "0 0 10px rgba(0,0,0,0.1)",
  },

  empty: {
    color: "gray",
    textAlign: "center",
  },
};