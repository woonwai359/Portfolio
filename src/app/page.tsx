import PortfolioForm from "../components/PortfolioFrom";
import TeacherView from "../components/TeacherView";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-pink-50 p-6 space-y-10">
      <PortfolioForm />
      <TeacherView />
    </main>
  );
}
