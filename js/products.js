// file: /public/js/product.js

function confirmDelete(deleteUrl) {
    Swal.fire({
        title: "Bạn có chắc chắn muốn xóa?",
        text: "Dữ liệu này sẽ bị xóa vĩnh viễn và không thể khôi phục!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Đúng, xóa nó!",
        cancelButtonText: "Hủy bỏ"
    }).then((result) => {
        if (result.isConfirmed) {
            // Chuyển hướng đến URL xóa khi người dùng xác nhận
            window.location.href = deleteUrl;
        }
    });
}