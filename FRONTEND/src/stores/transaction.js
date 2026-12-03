import { ref } from "vue";
import api from "../services/api";

const transactions = ref([]);
const loading = ref(false);
const error = ref(null);

async function getTransactions(params = {}) {
  loading.value = true;
  error.value = null;
  try {
    const response = await api.get("/transactions", {
      params,
    });
    transactions.value = response.data.data;
  } catch (err) {
    error.value = err.response?.data?.message || "Failed to get transactions";
    throw err;
  } finally {
    loading.value = false;
  }
}

async function addTransaction(data) {
  try {
    await api.post("/transactions", data);
  } catch (err) {
    error.value = err.response?.data?.message || "Failed to add transaction";
    throw err;
  }
}

async function deleteTransaction(id) {
  try {
    await api.delete(`/transactions/${id}`);
    transactions.value = transactions.value.filter(
      (transaction) => transaction.id !== id,
    );
  } catch (err) {
    error.value = err.response?.data?.message || "Failed to delete transaction";
    throw err;
  }
}

export function useTransactionStore() {
  return {
    transactions,
    loading,
    error,
    getTransactions,
    addTransaction,
    deleteTransaction,
  };
}
