from sqlalchemy.orm import Session
from ..database.models import Plugin
from ..schemas.plugin_schema import PluginCreate, PluginUpdate


class PluginService:
    @staticmethod
    def create_plugin(db: Session, plugin: PluginCreate):
        db_plugin = Plugin(**plugin.dict())
        db.add(db_plugin)
        db.commit()
        db.refresh(db_plugin)
        return db_plugin

    @staticmethod
    def get_plugin(db: Session, plugin_id: int):
        return db.query(Plugin).filter(Plugin.id == plugin_id).first()

    @staticmethod
    def get_all_plugins(db: Session, skip: int = 0, limit: int = 100):
        return db.query(Plugin).offset(skip).limit(limit).all()

    @staticmethod
    def get_plugins_by_category(db: Session, category: str):
        return db.query(Plugin).filter(Plugin.category == category).all()

    @staticmethod
    def update_plugin(db: Session, plugin_id: int, plugin_update: PluginUpdate):
        db_plugin = db.query(Plugin).filter(Plugin.id == plugin_id).first()
        if db_plugin:
            update_data = plugin_update.dict(exclude_unset=True)
            for key, value in update_data.items():
                setattr(db_plugin, key, value)
            db.commit()
            db.refresh(db_plugin)
        return db_plugin

    @staticmethod
    def delete_plugin(db: Session, plugin_id: int):
        db_plugin = db.query(Plugin).filter(Plugin.id == plugin_id).first()
        if db_plugin:
            db.delete(db_plugin)
            db.commit()
        return db_plugin
