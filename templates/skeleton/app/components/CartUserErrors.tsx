import type {CartUserError} from '@shopify/hydrogen-react/storefront-api-types';

export type CartUserErrorsProps = {
  userErrors?: CartUserError[];
};

export function CartUserErrors({userErrors}: CartUserErrorsProps) {
  if (!userErrors || userErrors.length === 0) {
    return null;
  }

  return (
    <div className="cart-user-errors" role="alert">
      <h4>Errors</h4>
      <ul>
        {userErrors.map((userError, index) => (
          <li key={`${userError.code}-${userError.field}-${index}`}>
            {userError.message}
            {userError.field && (
              <span className="error-field">
                {' '}
                (Field: {userError.field.join('.')})
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
