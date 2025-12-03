window.ShowToastr = (type, message) => {
    if (type === "success") {
        toastr.success(message, "Operación Correcta", { timeOut: 5000 });
    }
    if (type === "error") {
        toastr.error(message, "Operación Incorrecta", { timeOut: 5000 });
    }
    if (type === "warning") {
        toastr.warning(message, "Precaución algo no salio como se esperaba", { timeOut: 5000 })
    }
    if (type === "info") {
        toastr.info(message, "Este es un mensaje de información", { timeOut: 5000 })
    }
}