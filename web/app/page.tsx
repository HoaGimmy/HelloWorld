"use client";

import { useMemo, useState } from "react";
import {
  Activity, Archive, ArrowDownRight, ArrowUpRight, Bell, CalendarDays,
  CheckCircle2, ChevronDown, CircleDollarSign, ClipboardList, DoorOpen,
  Factory, FileText, FolderKanban, Gauge, HardHat, LayoutDashboard,
  Menu, Package, Plus, Search, Settings, ShieldCheck, Users, Wallet,
  X, Wrench,
} from "lucide-react";

type ModuleKey = "Tổng quan" | "Khách hàng" | "Công trình" | "Báo giá" | "Sản xuất" | "Kho vật tư" | "Lắp đặt" | "Tài chính" | "Bảo hành";

const nav: { label: ModuleKey; icon: typeof Gauge; group: string }[] = [
  { label: "Tổng quan", icon: LayoutDashboard, group: "Điều hành" },
  { label: "Khách hàng", icon: Users, group: "Kinh doanh" },
  { label: "Công trình", icon: FolderKanban, group: "Kinh doanh" },
  { label: "Báo giá", icon: FileText, group: "Kinh doanh" },
  { label: "Sản xuất", icon: Factory, group: "Vận hành" },
  { label: "Kho vật tư", icon: Package, group: "Vận hành" },
  { label: "Lắp đặt", icon: HardHat, group: "Vận hành" },
  { label: "Tài chính", icon: Wallet, group: "Tài chính" },
  { label: "Bảo hành", icon: ShieldCheck, group: "Hậu mãi" },
];

const projects = [
  { code: "MP-26-0128", name: "Nhà phố anh Hưng", customer: "Nguyễn Văn Hưng", system: "Xingfa QĐ · CMECH", area: "186,5 m²", value: "542.000.000", status: "Đang sản xuất", tone: "blue" },
  { code: "MP-26-0127", name: "Biệt thự Vinhomes", customer: "Trần Minh Quân", system: "Maxpro · CMECH", area: "224,0 m²", value: "718.000.000", status: "Chờ sản xuất", tone: "amber" },
  { code: "MP-26-0126", name: "Nhà ở Cầu Giấy", customer: "Lê Thu Hà", system: "Xingfa Class A", area: "98,2 m²", value: "286.000.000", status: "Đang lắp đặt", tone: "green" },
  { code: "MP-26-0125", name: "Văn phòng Hà Đông", customer: "Công ty An Phát", system: "Hopo · Kinlong", area: "312,8 m²", value: "896.000.000", status: "Đã nghiệm thu", tone: "slate" },
];

const production = [
  { name: "Nhà phố anh Hưng", code: "SX-26-0086", step: "Gia công", progress: 68, due: "06/12/2026" },
  { name: "Biệt thự Vinhomes", code: "SX-26-0085", step: "Chờ vật tư", progress: 12, due: "08/12/2026" },
  { name: "Nhà ở Cầu Giấy", code: "SX-26-0084", step: "Đóng gói", progress: 92, due: "04/12/2026" },
];

const money = (value: string) => value + " VNĐ";

export default function Home() {
  const [active, setActive] = useState<ModuleKey>("Tổng quan");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [showNew, setShowNew] = useState(false);
  const [period, setPeriod] = useState("Tháng 12/2026");
  const filteredProjects = useMemo(
    () => projects.filter((p) => [p.code, p.name, p.customer].join(" ").toLowerCase().includes(query.toLowerCase())),
    [query],
  );

  return (
    <main className="app-shell">
      {mobileOpen && <button className="mobile-scrim" aria-label="Đóng menu" onClick={() => setMobileOpen(false)} />}
      <aside className={`sidebar ${mobileOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-mark"><DoorOpen size={22} strokeWidth={2.1} /></div>
          <div><strong>MP WINDOWS</strong><span>BUSINESS MANAGEMENT</span></div>
          <button className="icon-button mobile-close" onClick={() => setMobileOpen(false)} aria-label="Đóng"><X size={18}/></button>
        </div>
        <div className="company-switch"><div className="company-avatar">MP</div><div><b>CÔNG TY CỔ PHẦN</b><span>MPWINDOWS</span></div><ChevronDown size={15}/></div>
        {["Điều hành", "Kinh doanh", "Vận hành", "Tài chính", "Hậu mãi"].map((group) => (
          <div className="nav-group" key={group}>
            <p>{group}</p>
            {nav.filter((item) => item.group === group).map(({ label, icon: Icon }) => (
              <button key={label} className={`nav-link ${active === label ? "active" : ""}`} onClick={() => { setActive(label); setMobileOpen(false); }}>
                <Icon size={17}/><span>{label}</span>{label === "Sản xuất" && <i className="nav-count">3</i>}
              </button>
            ))}
          </div>
        ))}
        <div className="sidebar-bottom">
          <button className="nav-link"><Settings size={17}/><span>Cài đặt hệ thống</span></button>
          <div className="user-card"><div className="user-avatar">H</div><div><b>Quản trị viên</b><span>Chủ doanh nghiệp</span></div><ChevronDown size={15}/></div>
        </div>
      </aside>

      <section className="workspace">
        <header className="topbar">
          <div className="topbar-left"><button className="icon-button mobile-menu" onClick={() => setMobileOpen(true)} aria-label="Mở menu"><Menu size={20}/></button><div className="breadcrumb">MP WINDOWS <span>/</span> <b>{active}</b></div></div>
          <div className="topbar-actions"><div className="global-search"><Search size={16}/><input placeholder="Tìm khách hàng, công trình..." value={query} onChange={(e) => setQuery(e.target.value)}/><kbd>⌘ K</kbd></div><button className="icon-button notification" aria-label="Thông báo"><Bell size={18}/><i/></button><div className="top-user">H</div></div>
        </header>

        <div className="page-content">
          <div className="page-heading"><div><div className="eyebrow">THỨ SÁU, 04 THÁNG 12, 2026</div><h1>{active === "Tổng quan" ? "Tổng quan hoạt động" : active}</h1><p>Theo dõi và điều hành hoạt động kinh doanh MP WINDOWS.</p></div><div className="heading-actions"><select value={period} onChange={(e) => setPeriod(e.target.value)}><option>Tháng 12/2026</option><option>Tháng 11/2026</option><option>Quý IV/2026</option><option>Năm 2026</option></select><button className="primary-button" onClick={() => setShowNew(true)}><Plus size={17}/> Tạo mới</button></div></div>

          {active !== "Tổng quan" && <div className="module-banner"><div className="module-icon"><ClipboardList size={22}/></div><div><b>Khu vực {active}</b><span>Giao diện tổng quan bản đầu tiên. Các biểu mẫu và luồng dữ liệu sẽ được hoàn thiện theo từng phân hệ.</span></div></div>}

          <div className="stats-grid">
            <Stat icon={FolderKanban} label="Công trình đang triển khai" value="28" change="+4 công trình" trend="up" color="blue"/>
            <Stat icon={CircleDollarSign} label="Giá trị hợp đồng tháng" value="3,18 tỷ" change="+12,8% so tháng trước" trend="up" color="green"/>
            <Stat icon={Factory} label="Đơn sản xuất đang chạy" value="12" change="3 đơn cần theo dõi" trend="down" color="amber"/>
            <Stat icon={Wallet} label="Công nợ phải thu" value="1,26 tỷ" change="5 khoản quá hạn" trend="down" color="rose"/>
          </div>

          <div className="overview-grid">
            <section className="panel pipeline-panel">
              <div className="panel-heading"><div><h2>Phễu kinh doanh</h2><p>Tình trạng khách hàng theo hành trình</p></div><button className="subtle-button">Chi tiết <ArrowUpRight size={14}/></button></div>
              <div className="pipeline-total"><strong>146</strong><span>Khách hàng đang theo dõi</span><em>+18,4%</em></div>
              <div className="pipeline-bars">
                {[["Khảo sát",34,"#647f9d"],["Báo giá",28,"#7895b1"],["Đang tư vấn",41,"#a5b7c9"],["Đàm phán",19,"#d3a66b"],["Đã chốt",24,"#5f927d"]].map(([name,count,color]) => <div className="pipeline-row" key={String(name)}><span>{name}</span><div className="bar-track"><i style={{width:`${Number(count)/41*100}%`,background:String(color)}}/></div><b>{count}</b></div>)}
              </div>
            </section>
            <section className="panel revenue-panel">
              <div className="panel-heading"><div><h2>Doanh thu hợp đồng</h2><p>Giá trị ký mới theo tháng</p></div><button className="icon-button"><Activity size={17}/></button></div>
              <div className="revenue-number">3.180.000.000 <small>VNĐ</small></div>
              <div className="revenue-change"><ArrowUpRight size={15}/> 12,8% <span>so với tháng trước</span></div>
              <div className="chart-bars">{[35,48,42,62,54,76,68,88,71,95,80,100].map((h,i)=><div key={i} className="chart-column"><i style={{height:`${h}%`}}/><span>{["T1","T2","T3","T4","T5","T6","T7","T8","T9","T10","T11","T12"][i]}</span></div>)}</div>
            </section>
          </div>

          <section className="panel projects-panel">
            <div className="panel-heading"><div><h2>Công trình gần đây</h2><p>Danh sách công trình được cập nhật gần nhất</p></div><button className="subtle-button" onClick={() => setActive("Công trình")}>Xem tất cả <ArrowUpRight size={14}/></button></div>
            <div className="table-wrap"><table><thead><tr><th>MÃ CÔNG TRÌNH</th><th>TÊN CÔNG TRÌNH / KHÁCH HÀNG</th><th>HỆ NHÔM</th><th>KHỐI LƯỢNG</th><th>GIÁ TRỊ HĐ</th><th>TRẠNG THÁI</th></tr></thead><tbody>{filteredProjects.map((p)=><tr key={p.code}><td><b className="code">{p.code}</b></td><td><strong>{p.name}</strong><span className="sub-cell">{p.customer}</span></td><td>{p.system}</td><td>{p.area}</td><td className="money">{money(p.value)}</td><td><span className={`status status-${p.tone}`}><i/>{p.status}</span></td></tr>)}</tbody></table>{filteredProjects.length===0&&<div className="empty-state">Không tìm thấy công trình phù hợp.</div>}</div>
          </section>

          <div className="bottom-grid">
            <section className="panel production-panel"><div className="panel-heading"><div><h2>Tiến độ nhà máy</h2><p>Theo dõi các lệnh sản xuất đang mở</p></div><button className="subtle-button" onClick={()=>setActive("Sản xuất")}>Quản lý sản xuất <ArrowUpRight size={14}/></button></div><div className="production-list">{production.map((p)=><div className="production-item" key={p.code}><div className="production-symbol"><Wrench size={17}/></div><div className="production-info"><div><b>{p.name}</b><span>{p.code} · {p.step}</span></div><div className="progress-line"><i style={{width:`${p.progress}%`}}/></div></div><div className="production-meta"><b>{p.progress}%</b><span>Hẹn {p.due}</span></div></div>)}</div></section>
            <section className="panel receivable-panel"><div className="panel-heading"><div><h2>Công nợ cần thu</h2><p>Các khoản cần ưu tiên xử lý</p></div><button className="icon-button"><CalendarDays size={17}/></button></div><div className="receivable-total">1.260.000.000 <small>VNĐ</small></div><div className="receivable-row"><div><b>Nhà phố anh Hưng</b><span>Đợt 2 · MP-26-0128</span></div><strong>180.000.000</strong></div><div className="receivable-row"><div><b>Biệt thự Vinhomes</b><span>Đợt 1 · MP-26-0127</span></div><strong>250.000.000</strong></div><button className="full-link" onClick={()=>setActive("Tài chính")}>Mở sổ công nợ <ArrowUpRight size={14}/></button></section>
          </div>
          <footer className="footer"><span>© 2026 MP WINDOWS · HỆ THỐNG QUẢN TRỊ NỘI BỘ</span><span><i className="online-dot"/> Bản thiết kế giao diện · Dữ liệu minh họa</span></footer>
        </div>
      </section>

      {showNew && <div className="modal-backdrop" onClick={()=>setShowNew(false)}><div className="modal" onClick={(e)=>e.stopPropagation()}><div className="modal-head"><div><h3>Tạo mới dữ liệu</h3><p>Chọn loại hồ sơ muốn khởi tạo</p></div><button className="icon-button" onClick={()=>setShowNew(false)}><X size={18}/></button></div><div className="create-options">{[{label:"Khách hàng mới",desc:"Thêm khách hàng hoặc đầu mối tiềm năng",icon:Users},{label:"Công trình mới",desc:"Tạo hồ sơ công trình và chủ đầu tư",icon:FolderKanban},{label:"Báo giá mới",desc:"Lập báo giá cho khách hàng",icon:FileText},{label:"Lệnh sản xuất",desc:"Tạo lệnh sản xuất theo hợp đồng",icon:Factory}].map(({label,desc,icon:Icon})=><button key={label} onClick={()=>{setActive(label==="Khách hàng mới"?"Khách hàng":label==="Báo giá mới"?"Báo giá":label==="Lệnh sản xuất"?"Sản xuất":"Công trình");setShowNew(false)}}><Icon size={19}/><span><b>{label}</b><small>{desc}</small></span><ArrowUpRight size={15}/></button>)}</div></div></div>}
    </main>
  );
}

function Stat({icon:Icon,label,value,change,trend,color}:{icon:typeof Gauge;label:string;value:string;change:string;trend:"up"|"down";color:string}) {
  return <div className="stat-card"><div className="stat-top"><span>{label}</span><i className={`stat-icon ${color}`}><Icon size={18}/></i></div><strong>{value}</strong><div className={`stat-change ${trend}`}>{trend==="up"?<ArrowUpRight size={14}/>:<ArrowDownRight size={14}/>}<span>{change}</span></div></div>;
}
