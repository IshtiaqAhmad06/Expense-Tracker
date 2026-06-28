function ExpensiveItems({ expense, deleteExpense }) {
    return (
      <div style={styles.item}>
        
        <div>
          <h3 style={styles.title}>{expense.title}</h3>
          <p style={styles.amount}>Rs {expense.amount}</p>
        </div>
  
        <button
          onClick={() => deleteExpense(expense.id)}
          style={styles.button}
        >
          Delete
        </button>
  
      </div>
    );
  }
  
  export default ExpensiveItems;
  
  const styles = {
    item: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      background: "#f4f4f4",
      padding: "10px",
      marginBottom: "10px",
      borderRadius: "6px",
    },
  
    title: {
      margin: 0,
      fontSize: "16px",
    },
  
    amount: {
      margin: 0,
      color: "green",
      fontWeight: "bold",
    },
  
    button: {
      background: "red",
      color: "white",
      border: "none",
      padding: "5px 10px",
      borderRadius: "5px",
      cursor: "pointer",
    },
  };