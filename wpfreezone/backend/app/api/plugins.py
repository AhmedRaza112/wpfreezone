from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from ..database.db import get_db
from ..schemas.plugin_schema import PluginCreate, PluginResponse, PluginUpdate
from ..services.plugin_service import PluginService

router = APIRouter(prefix="/api/plugins", tags=["plugins"])


@router.get("/", response_model=list[PluginResponse])
def get_all_plugins(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    """Get all plugins with pagination"""
    return PluginService.get_all_plugins(db, skip, limit)


@router.get("/{plugin_id}", response_model=PluginResponse)
def get_plugin(plugin_id: int, db: Session = Depends(get_db)):
    """Get a specific plugin by ID"""
    plugin = PluginService.get_plugin(db, plugin_id)
    if not plugin:
        raise HTTPException(status_code=404, detail="Plugin not found")
    return plugin


@router.get("/category/{category}", response_model=list[PluginResponse])
def get_plugins_by_category(category: str, db: Session = Depends(get_db)):
    """Get plugins by category"""
    return PluginService.get_plugins_by_category(db, category)


@router.post("/", response_model=PluginResponse)
def create_plugin(plugin: PluginCreate, db: Session = Depends(get_db)):
    """Create a new plugin"""
    return PluginService.create_plugin(db, plugin)


@router.put("/{plugin_id}", response_model=PluginResponse)
def update_plugin(plugin_id: int, plugin_update: PluginUpdate, db: Session = Depends(get_db)):
    """Update a plugin"""
    plugin = PluginService.update_plugin(db, plugin_id, plugin_update)
    if not plugin:
        raise HTTPException(status_code=404, detail="Plugin not found")
    return plugin


@router.delete("/{plugin_id}")
def delete_plugin(plugin_id: int, db: Session = Depends(get_db)):
    """Delete a plugin"""
    plugin = PluginService.delete_plugin(db, plugin_id)
    if not plugin:
        raise HTTPException(status_code=404, detail="Plugin not found")
    return {"detail": "Plugin deleted successfully"}
