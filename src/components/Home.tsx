export default function Home() {
    return (
        <div>
            <h2>Bài thực hành 02:</h2>
            <p>- Mục tiêu: Áp dụng các kiến thức liên quan đến React trong lập trình web: Props, State, Lifecycle, Axios, Typescript, React-Router</p>
            <p>- Thời gian làm bài từ: 08h15 đến 11h45, sinh viên tạo repo trên Github, đặt tên là <b>TH02_Mã sinh viên</b>, vd: TH02_B24DCCC014</p>
            <p>- Sinh viên push code lên github và add thầy vào repo (tài khoản github: nhannv@ptit.edu.vn)</p>

            <h3>Bài 1: Ứng dụng thời tiết</h3>
            <ul>
                <li>Sử dụng axios để lấy dữ liệu qua địa chỉ <b>https://wttr.in/tenThanhPho?format=j1</b>, trong đó <i>tenThanhPho</i> là tên thành phố do người dùng nhập vào</li>
                <li>Hiển thị kết quả là thông tin thời tiết của thành phố (Nhiệt độ, tình trạng thời tiết)</li>
            </ul>

            <h3>Bài 2: Ứng dụng danh sách sinh viên</h3>
            <ul>
                <li>Sử dụng axios để lấy dữ liệu danh sách sinh viên qua địa chỉ <b>https://jsonplaceholder.typicode.com/users</b></li>
                <li>Hiển thị danh sách sinh viên gồm các thông tin (Họ tên, email)</li>
                <li>Khi click vào 1 sinh viên thì hiển thị chi tiết (dùng React Router)</li>
            </ul>

            <h3>Bài 3: Ứng dụng xem tin tức</h3>
            <ul>
                <li>Sử dụng axios để lấy dữ liệu tin tức qua địa chỉ <b>https://api.spaceflightnewsapi.net/v4/articles?limit=10</b></li>
                <li>Hiển thị danh sách tin tức gồm các thông tin (Ảnh, tiêu đề, mô tả, link tin gốc, ngày đăng)</li>
            </ul>

            <p><b>Yêu cầu:</b> Toàn bộ bài sử dụng TypeScript, bắt buộc sử dụng các thư viện: axios, react-router-dom, cả 3 bài trong cùng 1 project, mỗi bài là một component.</p>
        </div>
    );
}
