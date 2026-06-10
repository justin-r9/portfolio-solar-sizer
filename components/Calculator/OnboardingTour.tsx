"use client";
import { useEffect, useState } from 'react';
import { Joyride } from 'react-joyride';

export function OnboardingTour() {
    const [run, setRun] = useState(false);

    useEffect(() => {
        // Only run on client, and only if not seen before
        const hasSeenTour = localStorage.getItem('iyidobi_tour_seen');
        if (!hasSeenTour) {
            setTimeout(() => setRun(true), 0);
            localStorage.setItem('iyidobi_tour_seen', 'true');
        }
    }, []);

    const handleJoyrideCallback = (data: any) => {
        const { status } = data;
        const finishedStatuses: string[] = ['finished', 'skipped'];

        if (finishedStatuses.includes(status)) {
            setRun(false);
            localStorage.setItem('iyidobi_tour_seen', 'true');
        }
    };

    const steps: any[] = [
        {
            target: 'body',
            content: 'Welcome to the Iyidobi Sizer! Let’s build your solar system in 3 easy steps. No electrical knowledge required.',
            placement: 'center',
            disableBeacon: true,
        },
        {
            target: '.tour-step-add',
            content: 'Start here! Choose a Quick Start bundle or pick items visually. We’ve already handled all the math in the background.',
            placement: 'bottom',
        },
        {
            target: '.tour-step-controls',
            content: 'Adjust how many items you have, and roughly how many hours you plan to use them daily.',
            placement: 'top',
        },
        {
            target: '.tour-step-advanced',
            content: 'Are you tech-savvy? Click this gear to override our defaults and edit the exact run and surge wattages.',
            placement: 'bottom',
        },
        {
            target: '.tour-step-remove',
            content: 'Changed your mind? Click the minus icon to remove any appliance from your system.',
            placement: 'bottom',
        },
        {
            target: '.tour-step-clear',
            content: 'Or, hit Clear All to completely wipe the slate clean and start from scratch.',
            placement: 'top',
        },
        {
            target: '.tour-step-results',
            content: 'Watch your exact Inverter, Battery, and Panel needs update in real-time as you tweak your list!',
            placement: 'left',
        }
    ];

    const tourStyles: any = {
        options: {
            primaryColor: '#FBBF24', // Assuming primary color
            textColor: '#1a1a1a',
            zIndex: 1000,
        },
        tooltipContainer: {
            textAlign: 'left'
        },
        buttonNext: {
            backgroundColor: '#1a1a1a',
            color: '#fff',
            borderRadius: '0',
            fontWeight: 'bold',
            textTransform: 'uppercase',
            border: '2px solid #1a1a1a'
        },
        buttonSkip: {
            color: '#1a1a1a',
            fontWeight: 'bold',
        }
    };

    const joyrideProps: any = {
        steps,
        run,
        continuous: true,
        showSkipButton: true,
        showProgress: true,
        disableOverlayClose: true,
        styles: tourStyles,
    };

    return (
        <Joyride {...joyrideProps} />
    );
}
