// File: http://localhost/web_qlsp/Public/js/result.js

function checkFlashMessage(status) {
    if (!status) return;

    const config = {
        success: {
            title: 'Thành công!',
            text: 'Thao tác đã được thực hiện thành công.',
            icon: 'success'
        },
        error: {
            title: 'Lỗi!',
            text: 'Có lỗi xảy ra trong quá trình xử lý.',
            icon: 'error'
        }
    };

    const currentConfig = config[status];

    if (currentConfig) {
        Swal.fire({
            title: currentConfig.title,
            text: currentConfig.text,
            icon: currentConfig.icon,
            timer: 2000,
            showConfirmButton: false
        });
    }
}