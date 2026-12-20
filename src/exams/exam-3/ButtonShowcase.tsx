'use client';

import Button from './Button';

export default function ButtonShowcase() {
  return (
    <div>
      <h1>Button system</h1>

      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
        <Button color="blue">Save</Button>
        <Button>Cancel</Button>
        <Button color="red">Delete</Button>
        <Button color="blue" small>
          Small
        </Button>
        <Button color="blue" off>
          Disabled
        </Button>
      </div>
    </div>
  );
}
