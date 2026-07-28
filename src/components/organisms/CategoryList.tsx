import { useCategories } from '@/hooks/useCategories';
import CategoryItem from '@/components/molecules/CategoryItem';
import { Center, Spinner, Stack, Text } from '@chakra-ui/react';

function CategoryList() {
  const { data, isLoading, isError, error } = useCategories();

  if (isLoading) {
    return (
      <Center py={8}>
        <Spinner />
      </Center>
    );
  }

  if (isError) {
    return (
      <Text color="fg.error">読み込みに失敗しました: {error.message}</Text>
    );
  }

  if (!data || data.length === 0) {
    return <Text color="fg.muted">まだカテゴリが登録されていません。</Text>;
  }

  return (
    <Stack gap={3}>
      {data.map((category) => (
        <CategoryItem key={category.id} category={category} />
      ))}
    </Stack>
  );
}

export default CategoryList;
