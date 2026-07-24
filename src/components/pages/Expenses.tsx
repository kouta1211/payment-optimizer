// TODO: 支出記録ページ(src/components/pages/PaymentMethods.tsx と対応)。
// Container + Heading + ExpenseForm + ExpenseList を並べるだけの薄いページにする。
// ルーティング(src/App.tsx)とヘッダーのナビリンク(AppHeader.tsx)への追加もあわせて行う。

import { Container, Heading, Stack } from '@chakra-ui/react';
import ExpenseForm from '../organisms/ExpenseForm';
import ExpenseList from '../organisms/ExpenseList';

function Expenses() {
  return (
    <Container maxW="container.md" py={16}>
      <Stack gap={8}>
        <Heading size="2xl">支出記録</Heading>
        <ExpenseForm />
        <ExpenseList />
      </Stack>
    </Container>
  );
}

export default Expenses;
