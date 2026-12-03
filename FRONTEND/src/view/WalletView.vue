<script setup>
import { onMounted } from "vue";
import { useRoute } from "vue-router";
import { useWalletStore } from "../stores/wallet";
import { ref } from "vue";

const route = useRoute();
const walletStore = useWalletStore();
const editing = ref(false);
const editedName = ref("");
const selectedMonth = ref(new Date().getMonth() + 1);
const selectedYear = ref(new Date().getFullYear());
const years = Array.from(
  { length: 2030 - 2015 + 1 },
  (_, index) => 2015 + index,
);

onMounted(async () => {
  await Promise.all([
    walletStore.getWallet(route.params.walletId),
    transactionStore.getTransactions({
      wallet_id: route.params.walletId,
      month: selectedMonth.value,
      year: selectedYear.value,
    }),
  ]);
});

function startEditing() {
  editedName.value = walletStore.currentWallet.name;
  editing.value = true;
}
async function saveWalletName() {
  if (!editedName.value.trim()) {
    await deleteWalletConfirmation();
    return;
  }
  await walletStore.updateWallet(route.params.walletId, {
    name: editedName.value,
  });
  editing.value = false;
}
async function deleteWalletConfirmation() {
  if (confirm("Are you sure you want to delete this wallet?")) {
    await walletStore.deleteWallet(route.params.walletId);
    router.push("/");
  } else {
    editing.value = false;
  }
}
async function report() {
  await api.get("/reports/summary-by-category/expense", {
    params: {
      wallet_id: route.params.walletId,
      month: selectedMonth.value,
      year: selectedYear.value,
    },
  });
}
</script>

<template>
  <div class="max-w-[768px] mx-auto">
    <main
      class="px-5 py-8 lg:p-10 bg-slate-900 border border-slate-800 rounded-tl-3xl rounded-tr-3xl shadow flex flex-col gap-10 h-[calc(100vh_-_80px)] h-full overflow-y-auto"
    >
      <!-- Wallet name -->
      <div class="flex items-center gap-3.5">
        <RouterLink
          to="/"
          class="btn btn text-lg! aspect-[1/1] inline-flex! bg-transparent! p-3.5! border border-slate-700 items-center justify-center leading-[1]"
        >
          ←
        </RouterLink>

        <h1
          v-if="!editing"
          @click="startEditing"
          class="font-semibold line-clamp-1"
        >
          {{ walletStore.currentWallet?.name }}
        </h1>

        <!-- Edit wallet name -->
        <input
          v-else
          v-model="editedName"
          @keyup.enter="saveWalletName"
          autofocus
          type="text"
          class="hidden"
        />
      </div>

      <div class="w-full max-w-[700px] mx-auto">
        <!-- Balance -->
        <div
          class="pb-8 flex flex-col lg:flex-row lg:items-end justify-between gap-5"
        >
          <div>
            <h2 class="text-lg text-slate-400 font-medium mb-1">
              Total balance
            </h2>
            <div class="font-semibold line-clamp-1 text-4xl">
              {{ walletStore.currentWallet?.currency_code }}
              {{
                Number(walletStore.currentWallet?.balance ?? 0).toLocaleString(
                  "id-ID",
                )
              }}
            </div>
          </div>

          <div class="flex items-center gap-3">
            <button type="button" class="btn">Transfer Money</button>
            <button type="button" class="btn">Add Transaction</button>
          </div>
        </div>

        <!-- Year and Month Filter -->
        <div class="w-full py-2">
          <div
            class="grid grid-cols-[auto_1fr] items-center mb-5 border-b border-slate-700"
          >
            <div class="overflow-hidden rounded-tl-lg rounded-tr-lg">
              <select class="form-input">
                <option value="2026">2026</option>
                <option value="2025">2025</option>
              </select>
            </div>

            <div class="flex overflow-x-auto h-full">
              <button
                class="whitespace-nowrap h-full p-4 rounded-tl-lg rounded-tr-lg opacity-50"
              >
                January
              </button>
              <button
                class="whitespace-nowrap h-full p-4 rounded-tl-lg rounded-tr-lg opacity-50"
              >
                February
              </button>
              <button
                class="whitespace-nowrap h-full p-4 rounded-tl-lg rounded-tr-lg opacity-50"
              >
                March
              </button>
              <button
                class="whitespace-nowrap h-full p-4 rounded-tl-lg rounded-tr-lg opacity-50"
              >
                April
              </button>
              <button
                class="whitespace-nowrap h-full p-4 rounded-tl-lg rounded-tr-lg opacity-50"
              >
                May
              </button>
              <button
                class="whitespace-nowrap h-full p-4 rounded-tl-lg rounded-tr-lg opacity-50"
              >
                June
              </button>
              <button
                class="whitespace-nowrap h-full p-4 rounded-tl-lg rounded-tr-lg opacity-50"
              >
                July
              </button>
              <button
                class="whitespace-nowrap h-full p-4 rounded-tl-lg rounded-tr-lg opacity-50"
              >
                August
              </button>
              <button
                class="whitespace-nowrap h-full p-4 rounded-tl-lg rounded-tr-lg opacity-50"
              >
                September
              </button>
              <button
                class="whitespace-nowrap h-full p-4 rounded-tl-lg rounded-tr-lg opacity-50"
              >
                October
              </button>
              <button
                class="whitespace-nowrap h-full p-4 rounded-tl-lg rounded-tr-lg opacity-50"
              >
                November
              </button>
              <button
                class="whitespace-nowrap h-full p-4 rounded-tl-lg rounded-tr-lg opacity-50"
              >
                December
              </button>
            </div>
          </div>

          <!-- Expense and Income Charts -->
          <div class="grid grid-cols-2 gap-10 py-6">
            <div class="flex flex-col items-center gap-5">
              <h2 class="text-lg">EXPENSE</h2>
              <!-- Expense Doughnut Chart placeholder -->
              <div class="chart-expense"></div>
            </div>

            <div class="flex flex-col items-center gap-5">
              <h2 class="text-lg">INCOME</h2>
              <!-- Income Doughnut Chart placeholder -->
              <div class="chart-income"></div>
            </div>
          </div>

          <!-- Transactions -->
          <div class="flex items-center justify-between mt-7">
            <h3 class="text-xl font-medium">Transactions</h3>
          </div>

          <!-- Transaction Item 1: Expense -->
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
              <p>01 December 2026</p>
            </div>
          </div>

          <!-- Transaction Item 2: Income -->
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
              <p>01 December 2026</p>
            </div>
          </div>
        </div>
      </div>
    </main>

    <!-- Add Transaction Modal -->
    <div class="modal">
      <div class="modal-header">
        <div></div>
        <h3 class="text-lg">Add Transaction</h3>
        <button type="button" class="modal-close">×</button>
      </div>

      <div class="modal-body">
        <form class="flex flex-col gap-6">
          <div class="rounded-xl overflow-hidden">
            <select name="wallet_id" id="wallet_id" class="form-input">
              <option value="" disabled selected>Select Wallet</option>
              <option value="1">My Wallet</option>
            </select>

            <select name="category_id" id="category_id" class="form-input">
              <option value="" disabled selected>Select Categories</option>
              <option value="1">Shopping</option>
              <option value="2">Food</option>
            </select>

            <input
              type="number"
              id="amount"
              name="amount"
              class="form-input"
              placeholder="Amount"
            />

            <input type="date" id="date" name="date" class="form-input" />

            <textarea
              name="note"
              class="form-input"
              placeholder="Note"
            ></textarea>
          </div>

          <button type="submit" class="btn btn-lg w-full mt-4">Save</button>
        </form>
      </div>
    </div>

    <!-- Transfer Money Modal -->
    <div class="modal">
      <div class="modal-header">
        <div></div>
        <h3 class="text-lg">Transfer Money</h3>
        <button type="button" class="modal-close">×</button>
      </div>

      <div class="modal-body overflow-y-auto max-h-[calc(100vh_-_80px_-_77px)]">
        <form class="flex flex-col gap-6">
          <!-- FROM -->
          <div>
            <h3 class="mb-2">FROM</h3>

            <div class="rounded-xl overflow-hidden">
              <input
                type="number"
                id="amount_from"
                name="amount"
                class="form-input form-input-xl"
                placeholder="Enter amount"
              />

              <select name="wallet_from" class="form-input">
                <option value="" disabled selected>Select Wallet</option>
                <option value="1">My Wallet</option>
              </select>

              <select name="category_from" class="form-input">
                <option value="" disabled selected>Select Categories</option>
                <option value="1">Shopping</option>
                <option value="2">Food</option>
              </select>

              <textarea
                id="from_note"
                rows="3"
                name="from_note"
                class="form-input"
                placeholder="Enter note"
              ></textarea>
            </div>
          </div>

          <!-- TO -->
          <div>
            <h3 class="mb-2">TO</h3>

            <div class="rounded-xl overflow-hidden">
              <select name="wallet_to" class="form-input">
                <option value="" disabled selected>Select Wallet</option>
                <option value="1">My Wallet</option>
              </select>

              <select name="category_to" class="form-input">
                <option value="" disabled selected>Select Categories</option>
                <option value="1">Shopping</option>
                <option value="2">Food</option>
              </select>

              <textarea
                id="to_note"
                rows="3"
                name="to_note"
                class="form-input"
                placeholder="Enter note"
              ></textarea>
            </div>
          </div>

          <!-- DATE -->
          <div>
            <h3 class="mb-2">DATE</h3>

            <div class="rounded-xl overflow-hidden">
              <input
                type="date"
                id="transfer_date"
                name="date"
                class="form-input"
              />
            </div>
          </div>

          <button type="submit" class="btn btn-lg mt-4">Transfer</button>
        </form>
      </div>
    </div>
  </div>
</template>
