import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F6F8FA',
        padding: 16,
        paddingTop: 40,
    },

    title: {
        fontSize: 22,
        fontWeight: '800',
        textAlign: 'center',
        color: '#1A1A1A',
        marginBottom: 18,
    },

    configRow: {
        marginBottom: 20,
        backgroundColor: '#FFFFFF',
        paddingVertical: 14,
        paddingHorizontal: 14,
        borderRadius: 14,
        shadowColor: '#000',
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 3,
        borderWidth: 1,
        borderColor: '#E5E7EB',
    },

    label: {
        fontSize: 15,
        fontWeight: '600',
        marginBottom: 6,
        color: '#2C3E50',
    },

    input: {
        borderWidth: 2,
        borderColor: '#A9C6FF',
        backgroundColor: '#F7FAFF',
        borderRadius: 10,
        padding: 10,
        fontSize: 18,
        textAlign: 'center',
        letterSpacing: 1,
        color: '#1A1A1A',
        fontWeight: '600',
        shadowColor: '#A9C6FF',
        shadowOpacity: 0.15,
        shadowRadius: 3,
        elevation: 2,
    },

    buttonsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 10,
    },

    button: {
        flex: 1,
        marginHorizontal: 5,
        marginTop: 10,
        paddingVertical: 8,   
        borderRadius: 8,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOpacity: 0.07,
        shadowRadius: 2,
        elevation: 2,
    },

    startBtn: {
        backgroundColor: '#4CAF50',
    },
    pauseBtn: {
        backgroundColor: '#FFB547',
    },
    resetBtn: {
        backgroundColor: '#E74C3C',
    },

    buttonText: {
        color: '#FFF',
        fontWeight: '700',
        fontSize: 14,   
    },

    statsBox: {
        marginTop: 30,
        paddingVertical: 16,
        paddingHorizontal: 14,
        backgroundColor: '#FFFFFF',
        borderRadius: 14,
        shadowColor: '#000',
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 3,
        borderWidth: 1,
        borderColor: '#E5E7EB',
    },
    
    statsText: {
        fontSize: 16,
        marginBottom: 8,
        fontWeight: '600',
        color: '#34495E',
    }
});
