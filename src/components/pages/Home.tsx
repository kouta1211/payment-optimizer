import { Heading } from '@chakra-ui/react';
import PageContainer from '@/components/atoms/PageContainer';
import MonthlySummary from '@/components/organisms/MonthlySummary';

function Home() {
  return (
    <PageContainer>
      <Heading size="2xl">ホーム</Heading>
      <MonthlySummary />
    </PageContainer>
  );
}

export default Home;
