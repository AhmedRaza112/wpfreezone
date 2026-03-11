from sqlalchemy.orm import Session
from ..database.models import Theme
from ..schemas.theme_schema import ThemeCreate, ThemeUpdate


class ThemeService:
    @staticmethod
    def create_theme(db: Session, theme: ThemeCreate):
        db_theme = Theme(**theme.dict())
        db.add(db_theme)
        db.commit()
        db.refresh(db_theme)
        return db_theme

    @staticmethod
    def get_theme(db: Session, theme_id: int):
        return db.query(Theme).filter(Theme.id == theme_id).first()

    @staticmethod
    def get_all_themes(db: Session, skip: int = 0, limit: int = 100):
        return db.query(Theme).offset(skip).limit(limit).all()

    @staticmethod
    def get_themes_by_category(db: Session, category: str):
        return db.query(Theme).filter(Theme.category == category).all()

    @staticmethod
    def update_theme(db: Session, theme_id: int, theme_update: ThemeUpdate):
        db_theme = db.query(Theme).filter(Theme.id == theme_id).first()
        if db_theme:
            update_data = theme_update.dict(exclude_unset=True)
            for key, value in update_data.items():
                setattr(db_theme, key, value)
            db.commit()
            db.refresh(db_theme)
        return db_theme

    @staticmethod
    def delete_theme(db: Session, theme_id: int):
        db_theme = db.query(Theme).filter(Theme.id == theme_id).first()
        if db_theme:
            db.delete(db_theme)
            db.commit()
        return db_theme
