import Footer from './Footer';
import Header from './Header';

function Layout({ children}) {
  return (
    <div className="min-h-screen bg-secondary-50">
      <Header />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8">
        {children}
        <Footer />
      </main>

    </div>
  );
}

export default Layout;
