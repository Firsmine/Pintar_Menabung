export const BASE_URL = "http://localhost:8000/api"

export function getToken() {
    return localStorage.getItem("token")
}
export function setToken(token) {
    localStorage.setItem("token", token)
}
export function removeToken() {
    localStorage.removeItem("token")
}
export function getName(){
    return localStorage.getItem("name")
}
export function setName(name){
    localStorage.setItem("name",name)
}

export const jsonHeader= (withAuth = true)=>({
    "Content-Type":"application/json",
    "Accept":"application/json",
    ...(withAuth &&{"Authorization":`Bearer ${getToken()}`})
})

export const formatCurrency = (currency, amount) => {
    return Intl.NumberFormat('id-ID', { style: 'currency', currency:currency }).format(amount)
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