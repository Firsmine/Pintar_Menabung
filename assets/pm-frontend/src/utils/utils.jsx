export const BASE_URL = "http://localhost:8000/api"

export function setToken(token) {
    localStorage.setItem("token", token)
}
export function setName(name){
    localStorage.setItem("name",name)
}
export function getToken() {
    return localStorage.getItem("token")
}
export function removeToken() {
    localStorage.removeItem("token")
}

export const formatCurrency = (currency, amount) => {
    return Intl.NumberFormat('id-ID', { style: 'currency', currency, maximumFractionDigits: 0 }).format(amount)
}

export const formatDate = (dateStr) => {
    const date = new Date(dateStr)

    return date.toLocaleDateString('en-US', {
        day: '2-digit',
        month: 'long',
        year: 'numeric'
    })
}

export const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Des']