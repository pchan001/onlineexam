export default function Sidebar({ selected, onSelect }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-group-label">Topics & Exams</div>

      <div className="sidebar-item-row">
<div
  className="dash-sidebar-item"
  onClick={() => goToExam("Topic1", "Exam1")}
>
  Exam1
</div>

<div
  className="dash-sidebar-item"
  onClick={() => goToExam("Topic1", "Exam2")}
>
  Exam2
</div>

<div
  className="dash-sidebar-item"
  onClick={() => goToExam("Topic2", "Exam1")}
>
  Exam1
</div>

<div
  className="dash-sidebar-item"
  onClick={() => goToExam("Topic2", "Exam2")}
>
  Exam2
</div>
        <div
          className={`sidebar-item ${
            selected === "previous" ? "active" : ""
          }`}
          onClick={() => onSelect("previous")}
        >
          <span className="label-main">Previous Exams</span>
        </div>
      </div>

      <div className="sidebar-updates">
        <h4>Updates</h4>
        <p>Nov 2025: New Exams were added under Topic1</p>
        <p>July 2025: Exam questions under Topic2 were updated</p>
      </div>
    </aside>
  );
}
