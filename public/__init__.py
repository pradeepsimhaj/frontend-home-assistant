"""Frontend for Home Assistant."""
from pathlib import Path


import utils.transport
import utils.session
def where() -> Path:
    """Return path to the frontend."""
    return Path(__file__).parent
