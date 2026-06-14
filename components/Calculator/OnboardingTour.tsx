"use client";
import { useEffect, useState } from 'react';
import { Joyride } from 'react-joyride';

export function OnboardingTour() {
    const [run, setRun] = useState(false);

    useEffect(() => {
        // Only run on client, and only if not seen before
        const hasSeenTour = localStorage.getItem('gorosei_tour_seen');
        if (!hasSeenTour) {
            setTimeout(() => setRun(true), 0);
            localStorage.setItem('gorosei_tour_seen', 'true');
        }
    }, []);

    const handleJoyrideCallback = (data: any) => {
        const { status } = data;
        const finishedStatuses: string[] = ['finished', 'skipped'];

        if (finishedStatuses.includes(status)) {
            setRun(false);
            localStorage.setItem('gorosei_tour_seen', 'true');
        }
    };

    const steps: any[] = [
        {
            target: 'body',
            content: (
                <div className="text-left font-body">
                    <h3 className="font-bold text-lg uppercase font-display mb-2">Welcome!</h3>
                    <p className="text-sm">Welcome to the Gorosei Sizer! Let&apos;s build your solar system in 3 easy steps. No electrical knowledge required.</p>
                </div>
            ),
            placement: 'center',
            disableBeacon: true,
        },
        {
            target: '.tour-step-add',
            content: (
                <div className="text-left font-body">
                    <h3 className="font-bold text-lg uppercase font-display mb-2">Add Appliances</h3>
                    <p className="text-sm">Start here! Choose a Quick Start bundle or pick items visually. We&apos;ve already handled all the math in the background.</p>
                </div>
            ),
            placement: 'bottom',
        },
        {
            target: '.tour-step-controls',
            content: (
                <div className="text-left font-body">
                    <h3 className="font-bold text-lg uppercase font-display mb-2">Adjust Usage</h3>
                    <p className="text-sm">Adjust how many items you have, and roughly how many hours you plan to use them daily.</p>
                </div>
            ),
            placement: 'top',
        },
        {
            target: '.tour-step-advanced',
            content: (
                <div className="text-left font-body">
                    <h3 className="font-bold text-lg uppercase font-display mb-2">Advanced Settings</h3>
                    <p className="text-sm">Are you tech-savvy? Click this gear to override our defaults and edit the exact run and surge wattages.</p>
                </div>
            ),
            placement: 'bottom',
        },
        {
            target: '.tour-step-remove',
            content: (
                <div className="text-left font-body">
                    <h3 className="font-bold text-lg uppercase font-display mb-2">Remove Items</h3>
                    <p className="text-sm">Changed your mind? Click the minus icon to remove any appliance from your system.</p>
                </div>
            ),
            placement: 'bottom',
        },
        {
            target: '.tour-step-clear',
            content: (
                <div className="text-left font-body">
                    <h3 className="font-bold text-lg uppercase font-display mb-2">Start Over</h3>
                    <p className="text-sm">Or, hit Clear All to completely wipe the slate clean and start from scratch.</p>
                </div>
            ),
            placement: 'top',
        },
        {
            target: '.tour-step-results',
            content: (
                <div className="text-left font-body">
                    <h3 className="font-bold text-lg uppercase font-display mb-2">Real-Time Results</h3>
                    <p className="text-sm">Watch your exact Inverter, Battery, and Panel needs update in real-time as you tweak your list!</p>
                </div>
            ),
            placement: 'left',
        }
    ];

    const tourStyles: any = {
        options: {
            primaryColor: '#000000',
            textColor: '#000000',
            backgroundColor: '#ffffff',
            arrowColor: '#ffffff',
            overlayColor: 'rgba(0, 0, 0, 0.7)',
        },
        tooltip: {
            borderRadius: '0px',
            border: '4px solid #000000',
            boxShadow: '8px 8px 0px 0px rgba(0,0,0,1)',
        },
        buttonNext: {
            backgroundColor: '#facc15',
            color: '#000',
            fontWeight: 'bold',
            textTransform: 'uppercase',
            borderRadius: '0px',
            border: '2px solid #000',
            boxShadow: '2px 2px 0px 0px rgba(0,0,0,1)',
        },
        buttonBack: {
            color: '#000',
            fontWeight: 'bold',
            textTransform: 'uppercase',
        },
        buttonSkip: {
            color: '#000',
            fontWeight: 'bold',
            textTransform: 'uppercase',
        }
    };

    const joyrideProps: any = {
        steps,
        run,
        continuous: true,
        showSkipButton: true,
        showProgress: true,
        disableOverlayClose: true,
        scrollOffset: 120,
        styles: tourStyles,
    };

    return (
        <Joyride {...joyrideProps} />
    );
}
