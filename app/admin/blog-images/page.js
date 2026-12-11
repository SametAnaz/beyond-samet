import AdminLayoutWrapper from '../components/AdminLayoutWrapper';
import BlogImagesManagement from './components/BlogImagesManagement';

export default function AdminBlogImagesPage() {
  return (
    <AdminLayoutWrapper
      title="Blog Görselleri"
      description="Yazılarda kullanılan resimleri yükleyin ve düzenleyin"
    >
      <BlogImagesManagement />
    </AdminLayoutWrapper>
  );
}
