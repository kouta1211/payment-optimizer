import ListItemCard from '@/components/atoms/ListItemCard';
import { useDeleteCategory } from '@/hooks/useCategories';
import type { Category } from '@/types/category';
import { Button, Flex, Text } from '@chakra-ui/react';

function CategoryItem({ category }: { category: Category }) {
  const { mutate, isPending } = useDeleteCategory();
  return (
    <ListItemCard>
      <Flex direction="column">
        <Text fontWeight="bold">{category.name}</Text>
      </Flex>
      <Flex align="center" gap={3}>
        <Button
          size="sm"
          variant="outline"
          loading={isPending}
          onClick={() => mutate(category.id)}
        >
          削除
        </Button>
      </Flex>
    </ListItemCard>
  );
}

export default CategoryItem;
