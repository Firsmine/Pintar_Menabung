<script setup>
import { onMounted, ref } from "vue";
import { useWalletStore } from "../stores/wallet";
import { useTransactionStore } from "../stores/transaction";
import { useOptionStore } from "../stores/option";

const walletStore = useWalletStore();
const transactionStore = useTransactionStore();
const optionStore = useOptionStore();
const { currencies, categories } = optionStore;
const { wallets } = walletStore;
const isAddingWallet = ref(false);
const isAddingTransaction = ref(false);
const walletName = ref("");
const currencyCode = ref("");
const walletId = ref("");
const categoryId = ref("");
const amount = ref("");
const date = ref("");
const note = ref("");

onMounted(async () => {
  try {
    await Promise.all([
      walletStore.getWallets(),
      optionStore.getOptions(),
      transactionStore.getTransactions({
        per_page: 10,
      }),
    ]);
  } catch (err) {
    console.error("Failed to load overview", err);
  }
});

function showModalAddWallet() {
  isAddingWallet.value = true;
}
function showModalAddTransaction() {
  isAddingTransaction.value = true;
}
function closeModal() {
  isAddingWallet.value = false;
  isAddingTransaction.value = false;
}

async function handleAddWallet() {
  try {
    await walletStore.addWallet({
      name: walletName.value,
      currency_code: currencyCode.value,
    });
    await walletStore.getWallets();
    walletName.value = "";
    currencyCode.value = "";
    isAddingWallet.value = false;
    closeModal();
  } catch (err) {
    console.error("Failed to add wallet: ", err);
  }
}

async function handleAddTransaction() {
  try {
    await transactionStore.addTransaction({
      wallet_id: walletId.value,
      category_id: categoryId.value,
      amount: amount.value,
      date: date.value,
      note: note.value,
    });
    await Promise.all([
      walletStore.getWallets(),
      transactionStore.getTransactions({
        per_page: 10,
      }),
    ]);
    walletId.value = "";
    categoryId.value = "";
    amount.value = "";
    date.value = "";
    note.value = "";
    closeModal();
  } catch (err) {
    console.error("Failed to add transaction: ", err);
  }
}
</script>

<template>
  <div class="max-w-[768px] mx-auto">
    <main
      class="px-5 py-8 lg:p-10 bg-slate-900 border border-slate-800 rounded-tl-3xl rounded-tr-3xl shadow flex flex-col gap-10 h-[calc(100vh_-_80px)] h-full overflow-y-auto"
    >
      <!-- Welcome -->
      <div
        class="flex flex-col lg:flex-row lg:items-center justify-between gap-5"
      >
        <div>
          <h2 class="text-2xl font-semibold">Hi User 👋</h2>
          <p class="text-sm text-slate-400 mt-0.5">
            Let’s check where your money’s going and growing.
          </p>
        </div>

        <div class="flex items-center gap-3">
          <button @click="showModalAddTransaction" type="button" class="btn">
            Add Transaction
          </button>
        </div>
      </div>

      <!-- Balance -->
      <div class="-mb-3">
        <h3 class="text-xl font-medium mb-3">Balance</h3>

        <div
          class="flex flex-nowrap overflow-x-auto gap-3 lg:gap-4 pb-3 lg:pb-5"
        >
          <!-- Add Wallet Button -->
          <button
            @click="showModalAddWallet"
            type="button"
            class="border border-slate-700 p-5 rounded-xl flex items-center justify-center aspect-[5/2] text-4xl font-light hover:bg-slate-800"
          >
            +
          </button>

          <!-- Wallet Card 1 -->
          <RouterLink
            v-for="wallet in wallets"
            :key="wallet.id"
            :to="`/wallets/${wallet.id}`"
            class="p-5 border border-slate-700 rounded-xl inline-block pe-12 whitespace-nowrap hover:bg-slate-800"
          >
            <div class="font-medium text-slate-400 mb-1.5">
              {{ wallet.name }}
            </div>
            <div class="font-semibold amount line-clamp-1 text-2xl lg:text-3xl">
              {{ wallet.currency_code }}
              {{ Number(wallet.balance).toLocaleString("id-ID") }}
            </div>
          </RouterLink>

          <!-- Wallet Card 2 -->
          <!-- <a
            href="/wallets/2"
            class="p-5 border border-slate-700 rounded-xl inline-block pe-12 whitespace-nowrap hover:bg-slate-800"
          >
            <div class="font-medium text-slate-400 mb-1.5">Savings</div>
            <div class="font-semibold amount line-clamp-1 text-2xl lg:text-3xl">
              Rp 5.000.000
            </div>
          </a> -->
        </div>
      </div>

      <!-- Recent Transactions -->
      <div class="w-full max-w-[700px]">
        <h3 class="text-xl font-medium">Recent Transactions</h3>

        <!-- Expense Transaction -->
        <div
          class="cursor-pointer flex lg:items-center justify-between border-b border-slate-700 py-3 lg:py-4 gap-3 text-lg"
        >
          <div class="flex lg:items-center gap-3">
            <div
              class="aspect-[1/1] h-[40px] flex items-center justify-center bg-red-200 rounded-full"
            >
              🛒
            </div>

            <div>
              <div class="flex flex-col lg:flex-row lg:items-center lg:gap-3">
                <div class="font-medium">Shopping</div>
                <div class="text-slate-400 text-sm lg:text-[1rem]">
                  My Wallet
                </div>
              </div>

              <div class="text-slate-400 text-xs lg:text-sm">
                Shopping expenses
              </div>
            </div>
          </div>

          <div class="amount font-medium">
            -Rp 100.000
            <p>03 December 2026</p>
          </div>
        </div>

        <!-- Income Transaction -->
        <div
          class="cursor-pointer flex lg:items-center justify-between border-b border-slate-700 py-3 lg:py-4 gap-3 text-lg"
        >
          <div class="flex lg:items-center gap-3">
            <div
              class="aspect-[1/1] h-[40px] flex items-center justify-center bg-green-200 rounded-full"
            >
              💰
            </div>

            <div>
              <div class="flex flex-col lg:flex-row lg:items-center lg:gap-3">
                <div class="font-medium">Salary</div>
                <div class="text-slate-400 text-sm lg:text-[1rem]">
                  My Wallet
                </div>
              </div>

              <div class="text-slate-400 text-xs lg:text-sm">
                Monthly salary
              </div>
            </div>
          </div>

          <div class="amount font-medium">
            +Rp 5.000.000
            <p>02 December 2026</p>
          </div>
        </div>
      </div>
    </main>

    <!-- Add Wallet Modal -->
    <div class="modal" :class="{ 'is-open': isAddingWallet }">
      <div class="modal-header">
        <div></div>
        <h3 class="text-lg">Add Wallet</h3>
        <button @click="closeModal" type="button" class="modal-close">×</button>
      </div>

      <div class="modal-body">
        <form @submit.prevent="handleAddWallet" class="flex flex-col gap-6">
          <div class="rounded-xl overflow-hidden">
            <select
              v-model="currencyCode"
              name="currency_code"
              id="currency_code"
              class="form-input"
              required
            >
              <option value="" disabled>Select Currency</option>
              <option
                v-for="currency in currencies"
                :key="currency.id"
                :value="currency.code"
              >
                {{ currency.code }}
              </option>
            </select>

            <input
              v-model="walletName"
              type="text"
              id="name"
              name="name"
              class="form-input"
              placeholder="Wallet Name"
              required
            />
          </div>

          <button type="submit" class="btn btn-lg w-full mt-4">Save</button>
        </form>
      </div>
    </div>

    <!-- Add Transaction Modal -->
    <div class="modal" :class="{ 'is-open': isAddingTransaction }">
      <div class="modal-header">
        <div></div>
        <h3 class="text-lg">Add Transaction</h3>
        <button @click="closeModal" type="button" class="modal-close">×</button>
      </div>

      <div class="modal-body">
        <form
          @submit.prevent="handleAddTransaction"
          class="flex flex-col gap-6"
        >
          <div class="rounded-xl overflow-hidden">
            <select
              v-model="walletId"
              name="wallet_id"
              id="wallet_id"
              class="form-input"
              required
            >
              <option value="" disabled>Select Wallet</option>
              <option
                v-for="wallet in wallets"
                :key="wallet.id"
                :value="wallet.id"
              >
                {{ wallet.name }}
              </option>
            </select>

            <select
              v-model="categoryId"
              name="category_id"
              id="category_id"
              class="form-input"
              required
            >
              <option value="" disabled>Select Categories</option>
              <option
                v-for="category in categories"
                :key="category.id"
                :value="category.id"
              >
                {{ category.name }}
              </option>
            </select>

            <input
              v-model="amount"
              type="number"
              id="amount"
              name="amount"
              class="form-input"
              placeholder="Amount"
              min="1"
              required
            />

            <input
              v-model="date"
              type="date"
              id="date"
              name="date"
              class="form-input"
              required
            />

            <textarea
              v-model="note"
              name="note"
              class="form-input"
              placeholder="Note"
            ></textarea>
          </div>

          <button type="submit" class="btn btn-lg w-full mt-4">Save</button>
        </form>
      </div>
    </div>
  </div>
</template>
