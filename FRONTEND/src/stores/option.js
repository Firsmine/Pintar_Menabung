import { ref } from "vue";
import api from "../services/api";

const currencies = ref([]);
const categories = ref([]);
const loading = ref(false);
const error = ref(null);

async function getCurrencies() {
  try {
    const response = await api.get("/currencies");
    currencies.value = response.data.data.currencies;
  } catch (err) {
    error.value = err.response?.data?.message || "Failed to get currencies";
    console.log(err.response?.data);
    throw err;
  }
}

async function getCategories() {
  try {
    const response = await api.get("/categories");
    categories.value = response.data.data.categories;
  } catch (err) {
    error.value = err.response?.data?.message || "Failed to get categories";
    throw err;
  }
}

async function getOptions() {
  loading.value = true;
  error.value = null;
  try {
    await Promise.all([getCurrencies(), getCategories()]);
  } finally {
    loading.value = false;
  }
}

export function useOptionStore() {
  return {
    currencies,
    categories,
    loading,
    error,
    getCurrencies,
    getCategories,
    getOptions,
  };
}
