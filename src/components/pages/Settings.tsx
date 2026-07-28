import PageContainer from '@/components/atoms/PageContainer';
import CategoryForm from '@/components/organisms/CategoryForm';
import CategoryList from '@/components/organisms/CategoryList';
import { Heading } from '@chakra-ui/react';

function Settings() {
  return (
    <PageContainer>
      <Heading size="2xl">カテゴリの管理</Heading>
      <CategoryForm />
      <CategoryList />
    </PageContainer>
  );
}

export default Settings;
