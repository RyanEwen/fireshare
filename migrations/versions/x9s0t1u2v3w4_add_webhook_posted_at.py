"""add webhook_posted_at to video_info

Revision ID: x9s0t1u2v3w4
Revises: w8r9s0t1u2v3
Create Date: 2026-12-05 13:00:00.000000

"""
from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision = 'x9s0t1u2v3w4'
down_revision = 'w8r9s0t1u2v3'
branch_labels = None
depends_on = None


def column_exists(table_name, column_name):
    """Check if a column exists in a table."""
    bind = op.get_bind()
    inspector = sa.inspect(bind)
    columns = [col['name'] for col in inspector.get_columns(table_name)]
    return column_name in columns


def upgrade():
    if not column_exists('video_info', 'webhook_posted_at'):
        with op.batch_alter_table('video_info', schema=None) as batch_op:
            batch_op.add_column(sa.Column('webhook_posted_at', sa.DateTime(), nullable=True))


def downgrade():
    if column_exists('video_info', 'webhook_posted_at'):
        with op.batch_alter_table('video_info', schema=None) as batch_op:
            batch_op.drop_column('webhook_posted_at')
