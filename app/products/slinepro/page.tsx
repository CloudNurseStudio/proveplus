import type { Metadata } from 'next';
import { ProductPage } from '../../components/v2/product/ProductPage';

export const metadata: Metadata = {
  title: 'SLINEPRO | Prove+',
};

export default function SlineproPage() {
  return <ProductPage productId="slinepro" />;
}
