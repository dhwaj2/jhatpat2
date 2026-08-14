/* ==========================================================================
   JHATPAT PROTEIN - Premium GTM Campaign Interactive Engine
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // --------------------------------------------------------------------------
  // 1. Slide Navigation Progress Tracking (Intersection Observer)
  // --------------------------------------------------------------------------
  const sections = document.querySelectorAll('.proposal-section');
  const slideNavItems = document.querySelectorAll('.slide-nav-item');

  const observerOptions = {
    root: null,
    rootMargin: '-30% 0px -40% 0px', // Trigger when section is in the middle viewport
    threshold: 0.1
  };

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const targetId = entry.target.id;
        
        // Update left vertical indicator
        slideNavItems.forEach(item => {
          if (item.getAttribute('data-target') === targetId) {
            item.classList.add('active');
          } else {
            item.classList.remove('active');
          }
        });

        // Add active transition class to the section content
        entry.target.classList.add('active');
        
        // Trigger KPI Dashboard count-up if metrics section is visible
        if (targetId === 'metrics') {
          triggerCountUps();
        }
      }
    });
  }, observerOptions);

  sections.forEach(section => {
    sectionObserver.observe(section);
  });

  // Navigation click handers
  slideNavItems.forEach(item => {
    item.addEventListener('click', () => {
      const targetId = item.getAttribute('data-target');
      const targetSection = document.getElementById(targetId);
      if (targetSection) {
        window.scrollTo({
          top: targetSection.offsetTop - 80, // Offset for fixed header
          behavior: 'smooth'
        });
      }
    });
  });


  // --------------------------------------------------------------------------
  // 2. Brand Positioning Switcher Tabs
  // --------------------------------------------------------------------------
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabPanes = document.querySelectorAll('.tab-pane');

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetGroup = btn.getAttribute('data-tab');
      
      // Toggle button active classes
      tabButtons.forEach(t => t.classList.remove('active'));
      btn.classList.add('active');

      // Toggle content panes
      tabPanes.forEach(pane => {
        if (pane.id === `pane-${targetGroup}`) {
          pane.classList.add('active');
        } else {
          pane.classList.remove('active');
        }
      });
    });
  });


  // --------------------------------------------------------------------------
  // 3. Interactive Café Menu Customizer & Nutrition Model
  // --------------------------------------------------------------------------
  const menuCards = document.querySelectorAll('.menu-item-card');
  const previewDishName = document.getElementById('preview-dish-name');
  const dishGraphic = document.querySelector('.dish-base-visual');
  const sprinkleOverlay = document.getElementById('sachet-sprinkle');
  const toggleSachet = document.getElementById('toggle-sachet-boost');
  
  // Meter values
  const pBaseLabel = document.getElementById('p-base');
  const pAddedLabel = document.getElementById('p-added');
  const pTotalLabel = document.getElementById('p-total');
  const proteinFill = document.querySelector('.protein-fill');

  const fBaseLabel = document.getElementById('f-base');
  const fAddedLabel = document.getElementById('f-added');
  const fTotalLabel = document.getElementById('f-total');
  const fibreFill = document.querySelector('.fibre-fill');

  // Currently active menu parameters (default: poha)
  let activeMenuState = {
    dishKey: 'poha',
    dishName: 'Indori Poha',
    baseProtein: 4,
    baseFibre: 3
  };

  const updateNutritionDisplay = () => {
    const isBoosted = toggleSachet.checked;
    const addedProtein = isBoosted ? 10 : 0;
    const addedFibre = isBoosted ? 5 : 0;
    
    const totalProtein = activeMenuState.baseProtein + addedProtein;
    const totalFibre = activeMenuState.baseFibre + addedFibre;

    // Title update
    previewDishName.textContent = isBoosted 
      ? `Jhatpat Protein ${activeMenuState.dishName.replace('Indori ', '').replace('Comfort ', '').replace('Warming ', '')}`
      : activeMenuState.dishName;

    // Update text labels
    pBaseLabel.textContent = `${activeMenuState.baseProtein}g (Base)`;
    pAddedLabel.textContent = isBoosted ? `+ 10g Jhatpat` : '';
    pAddedLabel.style.opacity = isBoosted ? '1' : '0';
    pTotalLabel.textContent = `${totalProtein}g Total`;

    fBaseLabel.textContent = `${activeMenuState.baseFibre}g (Base)`;
    fAddedLabel.textContent = isBoosted ? `+ 5g Jhatpat` : '';
    fAddedLabel.style.opacity = isBoosted ? '1' : '0';
    fTotalLabel.textContent = `${totalFibre}g Total`;

    // Update fill bars (Percentage base: Protein max=25g, Fibre max=12g)
    const proteinPct = Math.min((totalProtein / 25) * 100, 100);
    const fibrePct = Math.min((totalFibre / 12) * 100, 100);

    proteinFill.style.width = `${proteinPct}%`;
    fibreFill.style.width = `${fibrePct}%`;

    // Sprinkle animation trigger on upgrade activation
    if (isBoosted) {
      sprinkleOverlay.classList.add('active');
    } else {
      sprinkleOverlay.classList.remove('active');
    }
  };

  // Click on a menu dish card
  menuCards.forEach(card => {
    card.addEventListener('click', () => {
      // Toggle card active states
      menuCards.forEach(c => c.classList.remove('active'));
      card.classList.add('active');

      // Update state data
      const dishKey = card.getAttribute('data-dish');
      const baseProtein = parseInt(card.getAttribute('data-base-protein'), 10);
      const baseFibre = parseInt(card.getAttribute('data-base-fibre'), 10);
      const dishName = card.querySelector('h4').textContent;

      activeMenuState = { dishKey, dishName, baseProtein, baseFibre };

      // Update graphic classes
      dishGraphic.className = 'dish-base-visual'; // Reset classes
      dishGraphic.classList.add(`graphic-${dishKey}`);

      // Temporary sprinkle re-trigger to show interactive change
      if (toggleSachet.checked) {
        sprinkleOverlay.classList.remove('active');
        void sprinkleOverlay.offsetWidth; // Trigger reflow for animation restart
        sprinkleOverlay.classList.add('active');
      }

      updateNutritionDisplay();
    });
  });

  // Toggle switch trigger
  toggleSachet.addEventListener('change', () => {
    updateNutritionDisplay();
  });

  // Initial customizer call
  updateNutritionDisplay();


  // --------------------------------------------------------------------------
  // 4. Interactive Locality Neighborhood Map
  // --------------------------------------------------------------------------
  const mapNodes = document.querySelectorAll('.map-node');
  const tacticTitle = document.getElementById('tactic-title');
  const tacticDesc = document.getElementById('tactic-desc');
  const tacticPoints = document.getElementById('tactic-points');
  const tacticIcon = document.querySelector('.tactic-icon-banner');

  const tacticData = {
    cafes: {
      title: 'Partner with 10–20 Cafés',
      icon: '☕',
      desc: 'Our anchor activation points. We deploy custom sachet counter displays and co-branded table menu strips directly onto tables, enabling low-risk food addition trials.',
      points: [
        'Place display stand containing 24 sachets directly next to cashier registers.',
        'Train café staff to ask: "Would you like to add a Jhatpat protein boost to your meal?"',
        'Incentivize partner outlets with high revenue splits on sachet additions.'
      ]
    },
    gyms: {
      title: 'Local Fitness Centers & Yoga Studios',
      icon: '🏋️',
      desc: 'Targeting fitness-oriented crowds who want protein but dislike heavy shakes. We set up product demos during morning batches and place sachet trial boxes at reception desks.',
      points: [
        'Distribute complimentary sachets alongside early morning workouts.',
        'Run post-workout recipe workshops demonstrating how Jhatpat blends into morning breakfast bowls.',
        'Provide custom co-branded trial cards containing QR codes for repeat online purchases.'
      ]
    },
    offices: {
      title: 'Co-working & Business Parks',
      icon: '💼',
      desc: 'Capturing busy corporate lunch boxes. We place sampling setups inside cafeteria spaces and distribute Jhatpat boxes inside corporate new-joinee onboarding kits.',
      points: [
        'Host lunch hour pop-ups featuring taste testing on simple local dishes.',
        'Distribute "Desk Nutrition Packs" (7 sachets) at corporate discounts.',
        'Collaborate with coworking cafeteria vendors to offer Jhatpat boost on standard lunch packages.'
      ]
    },
    housing: {
      title: 'Premium Apartment Communities',
      icon: '🏢',
      desc: 'Generating high-repeat family habits. We partner with Resident Welfare Associations (RWAs) to set up weekend stalls, run cooking sessions, and run local tiffin partnerships.',
      points: [
        'Set up interactive stalls during weekend community society events.',
        'Demonstrate how easily mothers can incorporate protein/fibre into children\'s regular dinner meals.',
        'Establish direct-to-home weekly subscription signups during events.'
      ]
    },
    tiffins: {
      title: 'Daily Lunch Tiffin Subscriptions',
      icon: '🍱',
      desc: 'Partnering with local gourmet healthy tiffin providers. Jhatpat sachets are packaged directly inside standard subscription boxes as a daily nutritional upgrade.',
      points: [
        'Slip co-branded trial card and one sachet inside tiffin delivery bags.',
        'Coordinate tiffin menus showing "Upgrade meal with Jhatpat sachet" on their mobile app.',
        'Run digital cross-promotions offering discounts on healthy subscriptions.'
      ]
    }
  };

  const updateTacticPanel = (nodeKey) => {
    const data = tacticData[nodeKey];
    if (!data) return;

    // Apply fade transition
    const panel = document.getElementById('tactic-detail-panel');
    panel.style.opacity = '0';
    panel.style.transform = 'translateY(5px)';

    setTimeout(() => {
      tacticIcon.textContent = data.icon;
      tacticTitle.textContent = data.title;
      tacticDesc.textContent = data.desc;

      // Rebuild points list
      tacticPoints.innerHTML = '';
      data.points.forEach(pt => {
        const li = document.createElement('li');
        li.textContent = pt;
        tacticPoints.appendChild(li);
      });

      panel.style.opacity = '1';
      panel.style.transform = 'translateY(0)';
    }, 200);
  };

  mapNodes.forEach(node => {
    // Click or hover triggers details update
    const handleNodeChange = () => {
      mapNodes.forEach(n => n.classList.remove('active'));
      node.classList.add('active');
      const nodeKey = node.getAttribute('data-node');
      updateTacticPanel(nodeKey);
    };

    node.addEventListener('click', handleNodeChange);
    node.addEventListener('mouseenter', handleNodeChange);
  });


  // --------------------------------------------------------------------------
  // 5. Creator Vertical Video Mockup Modal Playback
  // --------------------------------------------------------------------------
  const videoCards = document.querySelectorAll('.video-card');
  const videoModal = document.getElementById('creator-video-modal');
  const btnCloseModal = document.getElementById('btn-close-modal');
  const modalTitle = document.getElementById('modal-video-title');
  const modalDetails = document.getElementById('modal-video-details');
  const runningCaption = document.getElementById('running-caption-text');
  const playerTimeLabel = document.getElementById('player-time');
  const videoRunningBar = document.querySelector('.video-running-bar');

  const videoScripts = {
    sprinkle: {
      title: '"What I sprinkled Jhatpat on today"',
      details: 'Visual concept: Mobile-shot phone style reel. Quick cuts of a popular food creator visiting three locations in one day: eating lunch pg Poha, eating office desk Dal-rice, and evening street chaat. The creator tears, sprinkles, stirs, and eats at each spot. \n\nScript Tagline: "Zero shakes. Zero kitchen prep. Daily nutrition, Jhatpat."',
      captions: [
        'Breakfast PG Poha: Tear & Sprinkle',
        'Office Desk Dal-Rice: Sprinkle & Eat',
        'Street Chaat: Quick Protein addition!',
        'No taste changes. Absolutely seamless.'
      ],
      lengthSec: 15
    },
    lunchbox: {
      title: '"One sachet added to my work lunch"',
      details: 'Visual concept: Relatable mini-vlog. A corporate software engineer records their typical office lunchbox routine. It includes healthy home food, but is carb-heavy. The creator opens their desk drawer, pulls out a Jhatpat single sachet, sprinkles it over sabzi, and eats. \n\nScript Tagline: "Don\'t compromise your lunch. Just upgrade it in 10 seconds."',
      captions: [
        'My home-cooked lunchbox: Good but low protein.',
        'No time to clean shakers at work.',
        'Keep Jhatpat sachets in my desk drawer.',
        '10g Protein + 5g Fibre, jhatpat.'
      ],
      lengthSec: 20
    },
    'cafe-prep': {
      title: 'Café Staff Preparing Menu Boost',
      details: 'Visual concept: Behind-the-scenes aesthetic. High-quality slow-mo shot of a cafe chef assembling a fresh Curd Bowl. The camera focuses on the sachet being placed neatly alongside the tray. The server carries the tray and presents it to a dining customer. \n\nScript Tagline: "Point-of-eating boost. No kitchen changes, premium client value."',
      captions: [
        'Chef plates clean fresh Indori Poha.',
        'Server adds one sealed Jhatpat sachet on tray.',
        'Server presents to customer: Add your boost!',
        'Zero kitchen hassle. Higher client ticket.'
      ],
      lengthSec: 15
    },
    'first-reaction': {
      title: 'Customer First-Reaction Compilation',
      details: 'Visual concept: High-energy compilation reel. Split screen interviews showing customers trying local café menu items (Poha, Khichdi) boosted with Jhatpat for the first time. Focus is on surprise: "It tastes exactly like normal Poha, no heavy powdery texture!"',
      captions: [
        'Trying Jhatpat boosted Raita bowl...',
        'Wait! It tastes exactly like normal Raita!',
        'No sand or chalky feeling at all.',
        'This is brilliant. 10/10.'
      ],
      lengthSec: 25
    }
  };

  let playbackTimer = null;

  const runSimulatedPlayback = (script) => {
    let currentSec = 0;
    const duration = script.lengthSec;
    const captionsCount = script.captions.length;
    const secPerCaption = Math.ceil(duration / captionsCount);

    const updateTick = () => {
      currentSec++;
      if (currentSec > duration) {
        currentSec = 0; // Loop playback
      }

      // Update progress bar width
      const progressPct = (currentSec / duration) * 100;
      videoRunningBar.style.width = `${progressPct}%`;

      // Update time indicator
      const formatTime = (sec) => `0:${sec < 10 ? '0' + sec : sec}`;
      playerTimeLabel.textContent = `${formatTime(currentSec)} / ${formatTime(duration)}`;

      // Update active text caption
      const captionIndex = Math.min(Math.floor(currentSec / secPerCaption), captionsCount - 1);
      runningCaption.textContent = script.captions[captionIndex];
    };

    // Initial labels
    playerTimeLabel.textContent = `0:00 / 0:${duration}`;
    runningCaption.textContent = script.captions[0];
    videoRunningBar.style.width = '0%';

    clearInterval(playbackTimer);
    playbackTimer = setInterval(updateTick, 1000);
  };

  videoCards.forEach(card => {
    card.addEventListener('click', () => {
      const videoKey = card.getAttribute('data-video');
      const script = videoScripts[videoKey];
      if (!script) return;

      modalTitle.textContent = script.title;
      // Convert line breaks to HTML breaks
      modalDetails.innerHTML = script.details.replace(/\n/g, '<br>');

      videoModal.classList.add('active');
      runSimulatedPlayback(script);
    });
  });

  const closeModal = () => {
    videoModal.classList.remove('active');
    clearInterval(playbackTimer);
  };

  btnCloseModal.addEventListener('click', closeModal);
  videoModal.addEventListener('click', (e) => {
    if (e.target === videoModal) closeModal();
  });


  // --------------------------------------------------------------------------
  // 6. Campaign Creative Mockup Switcher
  // --------------------------------------------------------------------------
  const creativeTabs = document.querySelectorAll('.creative-tab');
  const mockupCanvases = document.querySelectorAll('.mockup-canvas');

  creativeTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const creativeKey = tab.getAttribute('data-creative');
      
      // Update active tabs
      creativeTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      // Update active canvas viewport
      mockupCanvases.forEach(canvas => {
        if (canvas.id === `canvas-${creativeKey}`) {
          canvas.classList.add('active');
        } else {
          canvas.classList.remove('active');
        }
      });
    });
  });


  // --------------------------------------------------------------------------
  // 7. Scientific Compliance & Lab Report Modal
  // --------------------------------------------------------------------------
  const btnOpenLab = document.getElementById('btn-open-lab-modal');
  const btnCloseLab = document.getElementById('btn-close-lab');
  const labModal = document.getElementById('lab-report-modal');

  btnOpenLab.addEventListener('click', () => {
    labModal.classList.add('active');
  });

  const closeLabModal = () => {
    labModal.classList.remove('active');
  };

  btnCloseLab.addEventListener('click', closeLabModal);
  labModal.addEventListener('click', (e) => {
    if (e.target === labModal) closeLabModal();
  });


  // --------------------------------------------------------------------------
  // 8. KPI Dashboard Count-Up Animation
  // --------------------------------------------------------------------------
  let countUpsTriggered = false;

  const triggerCountUps = () => {
    if (countUpsTriggered) return;
    countUpsTriggered = true;

    const countElements = document.querySelectorAll('.kpi-value');
    
    countElements.forEach(el => {
      const targetVal = parseInt(el.getAttribute('data-count'), 10);
      let currentVal = 0;
      const duration = 2000; // 2 seconds animation
      const steps = 50;
      const stepIncrement = Math.ceil(targetVal / steps);
      const intervalTime = duration / steps;

      const runCounter = setInterval(() => {
        currentVal += stepIncrement;
        if (currentVal >= targetVal) {
          currentVal = targetVal;
          clearInterval(runCounter);
        }

        // Apply custom formatting based on metric type
        if (targetVal === 35) {
          el.textContent = `${currentVal}%`;
        } else if (targetVal === 5000) {
          el.textContent = currentVal.toLocaleString();
        } else {
          el.textContent = currentVal;
        }
      }, intervalTime);
    });
  };


  // --------------------------------------------------------------------------
  // 9. Launch Pilot Action Submission
  // --------------------------------------------------------------------------
  const btnLaunchPilot = document.getElementById('btn-launch-pilot');
  const btnHeaderLaunch = document.querySelector('.header-actions .btn-primary');

  const handleLaunchSimulation = (e) => {
    e.preventDefault();
    
    // Create animated notification banner
    const alertBanner = document.createElement('div');
    alertBanner.style.position = 'fixed';
    alertBanner.style.bottom = '30px';
    alertBanner.style.right = '30px';
    alertBanner.style.backgroundColor = 'var(--text-dark)';
    alertBanner.style.color = 'var(--bg-cream)';
    alertBanner.style.padding = '20px 30px';
    alertBanner.style.borderRadius = '12px';
    alertBanner.style.boxShadow = 'var(--shadow-lg)';
    alertBanner.style.border = '1px solid var(--primary-orange)';
    alertBanner.style.zIndex = '300';
    alertBanner.style.fontFamily = 'var(--font-sans)';
    alertBanner.style.opacity = '0';
    alertBanner.style.transform = 'translateY(15px)';
    alertBanner.style.transition = 'var(--transition-smooth)';
    
    alertBanner.innerHTML = `
      <div style="display:flex; align-items:center; gap: 15px;">
        <span style="font-size: 1.5rem;">🚀</span>
        <div>
          <h4 style="color: var(--primary-orange); margin: 0; font-size:1rem;">GTM Pilot Simulation Initiated</h4>
          <p style="margin: 5px 0 0 0; font-size: 0.8rem; color:#8C8C85;">Bandra West GTM node structures activated. Standard tracking is live.</p>
        </div>
      </div>
    `;

    document.body.appendChild(alertBanner);

    // Fade in
    setTimeout(() => {
      alertBanner.style.opacity = '1';
      alertBanner.style.transform = 'translateY(0)';
    }, 100);

    // Fade out after 4 seconds
    setTimeout(() => {
      alertBanner.style.opacity = '0';
      alertBanner.style.transform = 'translateY(15px)';
      setTimeout(() => {
        alertBanner.remove();
      }, 400);
    }, 4000);
  };

  btnLaunchPilot.addEventListener('click', handleLaunchSimulation);
  btnHeaderLaunch.addEventListener('click', handleLaunchSimulation);

});
