const TELEGRAM_COMMANDS = {
    START: '/start',
    LOGIN: '/login',
    LOGOUT: '/logout',
    HELP: '/help',
    STATUS: '/status',
};

const TELEGRAM_MESSAGES = {
    WELCOME:
        'Chào mừng đến với Credit-Web Bot! \nSử dụng /login <username> <password> để đăng nhập.\n/help để xem danh sách lệnh',
    LOGIN_SYNTAX: 'Sai cú pháp. Vui lòng sử dụng: /login <username> <password>',
    LOGIN_SUCCESS:
        'Đăng nhập thành công! Chat ID của bạn đã được lưu trong hệ thống.',
    LOGIN_FAILED:
        'Đăng nhập thất bại. Vui lòng kiểm tra lại thông tin đăng nhập.',
    LOGOUT_SUCCESS:
        'Đăng xuất thành công! Chat ID của bạn đã được xóa khỏi hệ thống.',
    LOGOUT_FAILED: 'Đăng xuất thất bại. Vui lòng thử lại sau.',
    ALREADY_LOGGED_IN: 'Bạn đã đăng nhập rồi.',
    NOT_LOGGED_IN:
        'Bạn chưa đăng nhập. Vui lòng sử dụng /login <username> <password> để đăng nhập.',
    HELP: `Danh sách lệnh:
  /start - Bắt đầu sử dụng bot
  /login <username> <password> - Đăng nhập
  /logout - Đăng xuất
  /status - Kiểm tra trạng thái đăng nhập
  /help - Hiển thị danh sách lệnh`,
    STATUS_LOGGED_IN: 'Bạn đang đăng nhập với tài khoản: ',
    STATUS_NOT_LOGGED_IN: 'Bạn chưa đăng nhập.',
    INVALID_COMMAND: 'Lệnh không hợp lệ. Vui lòng sử dụng lệnh hợp lệ.',
};

module.exports = {
    TELEGRAM_COMMANDS,
    TELEGRAM_MESSAGES,
};
