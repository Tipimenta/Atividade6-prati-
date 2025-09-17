import styled, { keyframes } from 'styled-components';


const pulse = keyframes`
  50% { opacity: 0.5; }
`;


const SkeletonBase = styled.div`
  background-color: ${({ theme }) => theme.colors.skeleton};
  border-radius: ${({ theme }) => theme.radius};
  animation: ${pulse} 1.8s cubic-bezier(0.4, 0, 0.6, 1) infinite;
`;


const SkeletonCardWrapper = styled.div`
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius};
  background-color: ${({ theme }) => theme.colors.surface};
  overflow: hidden;
`;

const SkeletonImage = styled(SkeletonBase)`
  aspect-ratio: 1 / 1;
  width: 100%;
`;

const SkeletonBody = styled.div`
  padding: 16px;
`;

const SkeletonLine = styled(SkeletonBase)`
  height: 1.2em;
  margin-bottom: 8px;
  width: ${({ width = '100%' }) => width};
`;

const SkeletonButton = styled(SkeletonBase)`
  height: 42px;
  margin-top: 24px;
`;

function SkeletonCard() {
  return (
    <SkeletonCardWrapper aria-label="Carregando produto...">
      <SkeletonImage />
      <SkeletonBody>
        <SkeletonLine />
        <SkeletonLine width="70%" />
        <SkeletonLine width="40%" style={{ marginTop: '16px' }} />
        <SkeletonButton />
      </SkeletonBody>
    </SkeletonCardWrapper>
  );
}

export default SkeletonCard;