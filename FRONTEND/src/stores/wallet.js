import { ref } from "vue";
import api from "../services/api";

const wallets = ref([]);
const currentWallet = ref(null);
const loading = ref(false);
const error = ref(null);

async function getWallets() {
  loading.value = true;
  error.value = null;
  try {
    const response = await api.get("/wallets");
    wallets.value = response.data.data.wallets;
  } catch (err) {
    error.value = err.response?.data?.message || "Failed to get wallets";
    console.log("Status:", err.response?.status);
    console.log("Message:", err.response?.data);
    throw err;
  } finally {
    loading.value = false;
  }
}

async function getWalletDetail(id) {
  loading.value = true;
  error.value = null;
  try {
    const response = await api.get(`/wallets/${id}`);
    currentWallet.value = response.data.data;
    return currentWallet.value;
  } catch (err) {
    error.value = err.response?.data?.message || "Failed to get wallet";
    throw err;
  } finally {
    loading.value = false;
  }
}

async function addWallet(data) {
  try {
    const response = await api.post("/wallets", data);
    await getWallets();
    return response.data.data;
  } catch (err) {
    error.value = err.response?.data?.message || "Failed to add wallet";
    throw err;
  }
}

async function updateWallet(id, data) {
  try {
    const response = await api.put(`/wallets/${id}`, data);
    currentWallet.value = {
      ...currentWallet.value,
      ...response.data.data,
    };
    await getWallets();
    return response.data.data;
  } catch (err) {
    error.value = err.response?.data?.message || "Failed to update wallet";
    throw err;
  }
}

async function deleteWallet(id) {
  try {
    await api.delete(`/wallets/${id}`);
    wallets.value = wallets.value.filter((wallet) => wallet.id !== Number(id));
    if (currentWallet.value?.id === Number(id)) {
      currentWallet.value = null;
    }
  } catch (err) {
    error.value = err.response?.data?.message || "Failed to delete wallet";
    throw err;
  }
}

export function useWalletStore() {
  return {
    wallets,
    currentWallet,
    loading,
    error,
    getWallets,
    getWalletDetail,
    addWallet,
    updateWallet,
    deleteWallet,
  };
}
