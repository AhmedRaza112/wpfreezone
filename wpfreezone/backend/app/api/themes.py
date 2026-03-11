from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from ..database.db import get_db
from ..schemas.theme_schema import ThemeCreate, ThemeResponse, ThemeUpdate
from ..services.theme_service import ThemeService

router = APIRouter(prefix="/api/themes", tags=["themes"])


@router.get("/", response_model=list[ThemeResponse])
def get_all_themes(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    """Get all themes with pagination"""
    return ThemeService.get_all_themes(db, skip, limit)


@router.get("/{theme_id}", response_model=ThemeResponse)
def get_theme(theme_id: int, db: Session = Depends(get_db)):
    """Get a specific theme by ID"""
    theme = ThemeService.get_theme(db, theme_id)
    if not theme:
        raise HTTPException(status_code=404, detail="Theme not found")
    return theme


@router.get("/category/{category}", response_model=list[ThemeResponse])
def get_themes_by_category(category: str, db: Session = Depends(get_db)):
    """Get themes by category"""
    return ThemeService.get_themes_by_category(db, category)


@router.post("/", response_model=ThemeResponse)
def create_theme(theme: ThemeCreate, db: Session = Depends(get_db)):
    """Create a new theme"""
    return ThemeService.create_theme(db, theme)


@router.put("/{theme_id}", response_model=ThemeResponse)
def update_theme(theme_id: int, theme_update: ThemeUpdate, db: Session = Depends(get_db)):
    """Update a theme"""
    theme = ThemeService.update_theme(db, theme_id, theme_update)
    if not theme:
        raise HTTPException(status_code=404, detail="Theme not found")
    return theme


@router.delete("/{theme_id}")
def delete_theme(theme_id: int, db: Session = Depends(get_db)):
    """Delete a theme"""
    theme = ThemeService.delete_theme(db, theme_id)
    if not theme:
        raise HTTPException(status_code=404, detail="Theme not found")
    return {"detail": "Theme deleted successfully"}
